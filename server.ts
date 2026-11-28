import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const STORAGE_ROOT = path.join(__dirname, 'storage', 'certificates');
const PUBLIC_CERT_ROOT = path.join(__dirname, 'public', 'assets', 'certificates');

// Ensure certificate storage directories exist
fs.mkdirSync(STORAGE_ROOT, { recursive: true });
fs.mkdirSync(PUBLIC_CERT_ROOT, { recursive: true });

// Load Firebase project ID and Firestore database ID from firebase-applet-config.json
let firebaseProjectId = 'ai-studio-applet-webapp-1552d';
let firestoreDatabaseId = '(default)';
try {
  const cfgRaw = fs.readFileSync(
    path.join(__dirname, 'firebase-applet-config.json'),
    'utf-8'
  );
  const cfg = JSON.parse(cfgRaw) as {
    projectId?: string;
    firestoreDatabaseId?: string;
  };
  if (cfg.projectId) {
    firebaseProjectId = cfg.projectId;
  }
  if (cfg.firestoreDatabaseId) {
    firestoreDatabaseId = cfg.firestoreDatabaseId;
  }
} catch {
  // fallback to default projectId
}

function isSafeSegment(segment: string): boolean {
  return (
    typeof segment === 'string' &&
    segment.length >= 1 &&
    segment.length <= 160 &&
    /^[a-zA-Z0-9._-]+$/.test(segment) &&
    !segment.includes('..')
  );
}

interface StoredCertificateMeta {
  qualificationId: string;
  storedFileName: string;
  originalFileName: string;
  certificateTitle: string;
  mimeType: string;
  fileSize: number;
  uploadedAt: string;
  uploadedBy: string;
}

export interface ResolvedCertificateFile {
  qualificationId: string;
  filePath: string;
  storedFileName: string;
  originalFileName: string;
  mimeType: string;
  documentType: 'pdf' | 'image';
  fileSize: number;
  downloadUrl: string;
  storagePath: string;
}

function inferMimeType(fileName: string): string {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

function writeCertificateToDiskRoots(params: {
  qualificationId: string;
  fileName: string;
  buffer: Buffer;
  meta: StoredCertificateMeta;
}): void {
  const { qualificationId, fileName, buffer, meta } = params;
  for (const rootDir of [STORAGE_ROOT, PUBLIC_CERT_ROOT]) {
    const qualDir = path.join(rootDir, qualificationId);
    fs.mkdirSync(qualDir, { recursive: true });
    try {
      const existingFiles = fs.readdirSync(qualDir);
      for (const existing of existingFiles) {
        if (existing !== fileName && existing !== `${fileName}.meta.json`) {
          fs.rmSync(path.join(qualDir, existing), { force: true });
        }
      }
    } catch {
      // non-fatal cleanup
    }
    fs.writeFileSync(path.join(qualDir, fileName), buffer);
    fs.writeFileSync(
      path.join(qualDir, `${fileName}.meta.json`),
      JSON.stringify(meta, null, 2),
      'utf-8'
    );
  }
}

function findLocalCertificateFile(
  qualificationId: string,
  requestedFileName?: string
): ResolvedCertificateFile | null {
  if (!isSafeSegment(qualificationId)) return null;

  for (const rootDir of [STORAGE_ROOT, PUBLIC_CERT_ROOT]) {
    const qualDir = path.join(rootDir, qualificationId);
    if (!fs.existsSync(qualDir)) continue;

    let candidateName: string | null = null;
    if (requestedFileName && isSafeSegment(requestedFileName)) {
      const exactPath = path.join(qualDir, requestedFileName);
      if (fs.existsSync(exactPath) && fs.statSync(exactPath).isFile()) {
        candidateName = requestedFileName;
      }
    }

    if (!candidateName) {
      try {
        const files = fs
          .readdirSync(qualDir)
          .filter(
            (f) =>
              !f.endsWith('.meta.json') &&
              !f.startsWith('.') &&
              /\.(pdf|jpg|jpeg|png|webp)$/i.test(f)
          );
        if (files.length > 0) {
          candidateName = files[0];
        }
      } catch {
        // continue checking other root
      }
    }

    if (candidateName) {
      const filePath = path.join(qualDir, candidateName);
      const metaPath = path.join(qualDir, `${candidateName}.meta.json`);
      const stat = fs.statSync(filePath);
      if (stat.size <= 0) continue;

      let mimeType = inferMimeType(candidateName);
      let originalFileName = candidateName;

      if (fs.existsSync(metaPath)) {
        try {
          const meta = JSON.parse(
            fs.readFileSync(metaPath, 'utf-8')
          ) as Partial<StoredCertificateMeta>;
          if (meta.mimeType) mimeType = meta.mimeType;
          if (meta.originalFileName) originalFileName = meta.originalFileName;
        } catch {
          // use inferred defaults
        }
      }

      const documentType: 'pdf' | 'image' =
        mimeType === 'application/pdf' ||
        candidateName.toLowerCase().endsWith('.pdf')
          ? 'pdf'
          : 'image';

      return {
        qualificationId,
        filePath,
        storedFileName: candidateName,
        originalFileName,
        mimeType,
        documentType,
        fileSize: stat.size,
        downloadUrl: `/api/storage/certificates/${encodeURIComponent(
          qualificationId
        )}/${encodeURIComponent(candidateName)}`,
        storagePath: `certificates/${qualificationId}/${candidateName}`,
      };
    }
  }

  return null;
}

interface FirestoreRestDoc {
  fields?: {
    qualificationId?: { stringValue?: string };
    fileName?: { stringValue?: string };
    mimeType?: { stringValue?: string };
    chunkIndex?: { integerValue?: string; doubleValue?: number };
    totalChunks?: { integerValue?: string; doubleValue?: number };
    fileSize?: { integerValue?: string; doubleValue?: number };
    dataBase64?: { stringValue?: string };
  };
}

async function rehydrateCertificateFromFirestoreChunks(
  qualificationId: string,
  requestedFileName?: string
): Promise<ResolvedCertificateFile | null> {
  if (!isSafeSegment(qualificationId)) return null;

  const baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    firebaseProjectId
  )}/databases/${encodeURIComponent(
    firestoreDatabaseId
  )}/documents/certificate_file_chunks`;

  try {
    const firstChunkId = `${qualificationId}_chunk_0`;
    const firstRes = await fetch(
      `${baseUrl}/${encodeURIComponent(firstChunkId)}`
    );
    if (!firstRes.ok) {
      return null;
    }

    const firstDoc = (await firstRes.json()) as FirestoreRestDoc;
    const fields = firstDoc.fields;
    if (!fields || !fields.dataBase64?.stringValue) {
      return null;
    }

    const totalChunks = Number(
      fields.totalChunks?.integerValue ?? fields.totalChunks?.doubleValue ?? 1
    );
    if (!Number.isFinite(totalChunks) || totalChunks < 1 || totalChunks > 30) {
      return null;
    }

    const originalFileName =
      fields.fileName?.stringValue ||
      requestedFileName ||
      `${qualificationId}-certificate.jpg`;
    const mimeType =
      fields.mimeType?.stringValue || inferMimeType(originalFileName);

    const buffers: Buffer[] = [
      Buffer.from(fields.dataBase64.stringValue, 'base64'),
    ];

    for (let i = 1; i < totalChunks; i++) {
      const chunkId = `${qualificationId}_chunk_${i}`;
      const chunkRes = await fetch(`${baseUrl}/${encodeURIComponent(chunkId)}`);
      if (!chunkRes.ok) {
        return null;
      }
      const chunkDoc = (await chunkRes.json()) as FirestoreRestDoc;
      const b64 = chunkDoc.fields?.dataBase64?.stringValue;
      if (!b64) {
        return null;
      }
      buffers.push(Buffer.from(b64, 'base64'));
    }

    const fullBuffer = Buffer.concat(buffers);
    if (fullBuffer.length === 0) {
      return null;
    }

    const safeStoredName =
      requestedFileName && isSafeSegment(requestedFileName)
        ? requestedFileName
        : originalFileName
            .replace(/[^a-zA-Z0-9._-]/g, '_')
            .replace(/_+/g, '_')
            .slice(0, 120) || `${qualificationId}.jpg`;

    const meta: StoredCertificateMeta = {
      qualificationId,
      storedFileName: safeStoredName,
      originalFileName,
      certificateTitle: qualificationId,
      mimeType,
      fileSize: fullBuffer.length,
      uploadedAt: new Date().toISOString(),
      uploadedBy: 'firestore-chunk-rehydration',
    };

    writeCertificateToDiskRoots({
      qualificationId,
      fileName: safeStoredName,
      buffer: fullBuffer,
      meta,
    });

    return findLocalCertificateFile(qualificationId, safeStoredName);
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();

  // Status endpoint to inspect and auto-rehydrate all available certificate files
  app.get(
    '/api/storage/certificates/status',
    async (req: Request, res: Response) => {
      const requestedIdsRaw =
        typeof req.query.ids === 'string' ? req.query.ids : '';
      const idSet = new Set<string>();

      for (const rawId of requestedIdsRaw.split(',')) {
        const trimmed = rawId.trim();
        if (isSafeSegment(trimmed)) {
          idSet.add(trimmed);
        }
      }

      for (const rootDir of [STORAGE_ROOT, PUBLIC_CERT_ROOT]) {
        if (!fs.existsSync(rootDir)) continue;
        try {
          for (const entry of fs.readdirSync(rootDir, {
            withFileTypes: true,
          })) {
            if (entry.isDirectory() && isSafeSegment(entry.name)) {
              idSet.add(entry.name);
            }
          }
        } catch {
          // ignore directory read error
        }
      }

      const certificates: Record<
        string,
        {
          available: boolean;
          fileName: string;
          originalFileName: string;
          downloadUrl: string;
          storagePath: string;
          mimeType: string;
          documentType: 'pdf' | 'image';
          fileSize: number;
        }
      > = {};

      await Promise.all(
        Array.from(idSet).map(async (qualId) => {
          let resolved = findLocalCertificateFile(qualId);
          if (!resolved) {
            resolved = await rehydrateCertificateFromFirestoreChunks(qualId);
          }
          if (resolved) {
            certificates[qualId] = {
              available: true,
              fileName: resolved.storedFileName,
              originalFileName: resolved.originalFileName,
              downloadUrl: resolved.downloadUrl,
              storagePath: resolved.storagePath,
              mimeType: resolved.mimeType,
              documentType: resolved.documentType,
              fileSize: resolved.fileSize,
            };
          } else {
            certificates[qualId] = {
              available: false,
              fileName: '',
              originalFileName: '',
              downloadUrl: '',
              storagePath: '',
              mimeType: '',
              documentType: 'pdf',
              fileSize: 0,
            };
          }
        })
      );

      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({ certificates });
    }
  );

  // Publicly readable original certificate stream (supports inline preview & direct download)
  app.get(
    '/api/storage/certificates/:qualificationId/:fileName',
    async (req: Request, res: Response) => {
      const qualificationId = String(req.params.qualificationId || '');
      const fileName = String(req.params.fileName || '');

      if (!isSafeSegment(qualificationId) || !isSafeSegment(fileName)) {
        res.status(400).json({ error: 'Invalid certificate file path.' });
        return;
      }

      let resolved = findLocalCertificateFile(qualificationId, fileName);
      if (!resolved) {
        resolved = await rehydrateCertificateFromFirestoreChunks(
          qualificationId,
          fileName
        );
      }

      if (!resolved) {
        res.status(404).json({ error: 'Certificate file not found.' });
        return;
      }

      const safeDownloadName = resolved.originalFileName.replace(
        /["\r\n]/g,
        '_'
      );
      const isAttachment = req.query.download === '1';

      res.setHeader('Content-Type', resolved.mimeType);
      res.setHeader('Content-Length', String(resolved.fileSize));
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.setHeader(
        'Content-Disposition',
        `${isAttachment ? 'attachment' : 'inline'}; filename="${safeDownloadName}"`
      );

      const stream = fs.createReadStream(resolved.filePath);
      stream.pipe(res);
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Beauty By Richaa server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
