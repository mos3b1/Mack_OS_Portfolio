import React, { useState } from "react";
import windowWrapper from "#hoc/windowWrapper";
import WindowControls from "#components/windowControls";
import { Download, FileX } from "lucide-react";
import pdf from "../../public/files/resume.pdf";

// Correct CSS imports for react-pdf
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import { Document, Page, pdfjs } from "react-pdf";

// Import worker using Vite's ?url syntax
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const Resume = () => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loadError, setLoadError] = useState(null);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setLoadError(null);
    console.log(`PDF loaded successfully: ${numPages} pages`);
  }

  function onDocumentLoadError(error) {
    console.error("Error loading PDF:", error);
    setLoadError("Failed to load PDF file. The file might be corrupted or missing.");
  }

  return (
    <>
      <div id="window-header">
        <WindowControls target="resume" />
        <h2>Resume.pdf</h2>

        <a
          href={pdf}
          download
          className="cursor-pointer"
          title="Download resume"
        >
          <Download className="icon" />
        </a>
      </div>

      <div className="pdf-container" style={{ padding: '20px', textAlign: 'center', minHeight: '400px' }}>
        {loadError ? (
          <div className="pdf-error" style={{ color: '#ff4444', padding: '20px' }}>
            <FileX size={48} style={{ marginBottom: '10px' }} />
            <p>{loadError}</p>
            <p style={{ fontSize: '14px', marginTop: '10px' }}>
              Check browser console for details.
            </p>
          </div>
        ) : (
          <Document
            file={pdf}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={<div style={{ padding: '20px' }}>Loading PDF...</div>}
            error={<div style={{ color: '#ff4444', padding: '20px' }}>Failed to load PDF</div>}
          >
            <Page
              pageNumber={pageNumber}
              renderAnnotationLayer={false}
              renderTextLayer={false}
              width={800}
              height={300}
              loading={<div>Loading page...</div>}
            />
          </Document>
        )}
        
        {numPages && (
          <p style={{ marginTop: '10px', fontSize: '14px' }}>
            Page {pageNumber} of {numPages}
          </p>
        )}
      </div>
    </>
  );
};

const ResumeWindow = windowWrapper(Resume, "resume");
export default ResumeWindow;