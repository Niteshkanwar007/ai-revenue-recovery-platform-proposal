import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType,
} from 'docx';
import { saveAs } from 'file-saver';
import { PROPOSAL_METADATA, PROPOSAL_SECTIONS } from '../data/proposalData';

export const generateAndDownloadDocx = async () => {
  const children: any[] = [];

  // Title Header
  children.push(
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: 'SHINE DEZIGN INFONET (P) LTD.',
          bold: true,
          color: 'EE5223',
          size: 20, // 10pt
        }),
        new TextRun({
          text: '  |  CONFIDENTIAL EXECUTIVE PROPOSAL',
          bold: true,
          color: '64748B',
          size: 18,
        }),
      ],
    })
  );

  // Main Title
  children.push(
    new Paragraph({
      heading: HeadingLevel.TITLE,
      spacing: { before: 200, after: 120 },
      children: [
        new TextRun({
          text: PROPOSAL_METADATA.title,
          bold: true,
          color: '0F172A',
          size: 44, // 22pt
        }),
      ],
    })
  );

  // Subtitle
  children.push(
    new Paragraph({
      spacing: { after: 240 },
      children: [
        new TextRun({
          text: PROPOSAL_METADATA.subtitle,
          color: '475569',
          size: 24, // 12pt
        }),
      ],
    })
  );

  // Executive Quote Box
  children.push(
    new Paragraph({
      spacing: { before: 200, after: 200 },
      shading: {
        type: ShadingType.CLEAR,
        fill: 'F8FAFC',
        color: 'auto',
      },
      border: {
        left: {
          style: BorderStyle.SINGLE,
          size: 24, // 3pt border
          color: 'EE5223',
          space: 10,
        },
      },
      children: [
        new TextRun({
          text: `"${PROPOSAL_METADATA.executiveQuote}"`,
          italics: true,
          color: '334155',
          size: 22,
        }),
      ],
    })
  );

  // Metadata Table
  const metaRows = [
    ['Prepared For', PROPOSAL_METADATA.preparedFor, 'Prepared By', PROPOSAL_METADATA.preparedBy],
    ['Division', PROPOSAL_METADATA.division, 'Date & Release', `${PROPOSAL_METADATA.date} | ${PROPOSAL_METADATA.version}`],
  ];

  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: metaRows.map(
        (r) =>
          new TableRow({
            children: [
              new TableCell({
                width: { size: 20, type: WidthType.PERCENTAGE },
                shading: { fill: 'F1F5F9', type: ShadingType.CLEAR, color: 'auto' },
                children: [new Paragraph({ children: [new TextRun({ text: r[0], bold: true, size: 18, color: '64748B' })] })],
              }),
              new TableCell({
                width: { size: 30, type: WidthType.PERCENTAGE },
                children: [new Paragraph({ children: [new TextRun({ text: r[1], size: 18, color: '0F172A', bold: true })] })],
              }),
              new TableCell({
                width: { size: 20, type: WidthType.PERCENTAGE },
                shading: { fill: 'F1F5F9', type: ShadingType.CLEAR, color: 'auto' },
                children: [new Paragraph({ children: [new TextRun({ text: r[2], bold: true, size: 18, color: '64748B' })] })],
              }),
              new TableCell({
                width: { size: 30, type: WidthType.PERCENTAGE },
                children: [new Paragraph({ children: [new TextRun({ text: r[3], size: 18, color: '0F172A', bold: true })] })],
              }),
            ],
          })
      ),
    })
  );

  children.push(new Paragraph({ spacing: { after: 360 }, children: [] }));

  // Process all 14 proposal sections
  for (const sec of PROPOSAL_SECTIONS) {
    // Section Header
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 360, after: 120 },
        children: [
          new TextRun({
            text: `${sec.number}. ${sec.title}`,
            bold: true,
            color: 'EE5223',
            size: 32, // 16pt
          }),
        ],
      })
    );

    if (sec.subtitle) {
      children.push(
        new Paragraph({
          spacing: { after: 160 },
          children: [
            new TextRun({
              text: sec.subtitle.toUpperCase(),
              bold: true,
              color: '64748B',
              size: 18,
            }),
          ],
        })
      );
    }

    // Strategic Observation
    if (sec.executiveObservation) {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 160 },
          shading: { fill: 'FFFBEB', type: ShadingType.CLEAR, color: 'auto' },
          border: {
            left: { style: BorderStyle.SINGLE, size: 18, color: 'D97706', space: 8 },
          },
          children: [
            new TextRun({
              text: 'Strategic Observation: ',
              bold: true,
              color: 'B45309',
              size: 20,
            }),
            new TextRun({
              text: sec.executiveObservation,
              italics: true,
              color: '78350F',
              size: 20,
            }),
          ],
        })
      );
    }

    // Assessment
    if (sec.assessment) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 80 },
          children: [
            new TextRun({
              text: 'Strategic Assessment',
              bold: true,
              color: '0F172A',
              size: 22,
            }),
          ],
        })
      );

      const paragraphs = sec.assessment.split('\n\n');
      for (const p of paragraphs) {
        children.push(
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: p.trim(),
                color: '334155',
                size: 20,
              }),
            ],
          })
        );
      }
    }

    // Callout Box
    if (sec.calloutBox) {
      children.push(
        new Paragraph({
          spacing: { before: 160, after: 160 },
          shading: { fill: 'F8FAFC', type: ShadingType.CLEAR, color: 'auto' },
          border: {
            left: { style: BorderStyle.SINGLE, size: 18, color: 'EE5223', space: 8 },
            top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1', space: 4 },
            bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1', space: 4 },
            right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1', space: 4 },
          },
          children: [
            new TextRun({
              text: `${sec.calloutBox.title}: `,
              bold: true,
              color: 'EE5223',
              size: 20,
            }),
            new TextRun({
              text: sec.calloutBox.text,
              color: '334155',
              size: 20,
            }),
          ],
        })
      );
    }

    // Tables
    if (sec.tables) {
      for (const tbl of sec.tables) {
        if (tbl.caption) {
          children.push(
            new Paragraph({
              spacing: { before: 160, after: 80 },
              children: [
                new TextRun({
                  text: tbl.caption,
                  bold: true,
                  color: '475569',
                  size: 19,
                }),
              ],
            })
          );
        }

        const tableRows = [
          // Header Row
          new TableRow({
            tableHeader: true,
            children: tbl.headers.map(
              (h) =>
                new TableCell({
                  shading: { fill: '0F172A', type: ShadingType.CLEAR, color: 'auto' },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: h,
                          bold: true,
                          color: 'FFFFFF',
                          size: 18,
                        }),
                      ],
                    }),
                  ],
                })
            ),
          }),
          // Data Rows
          ...tbl.rows.map(
            (r, rIdx) =>
              new TableRow({
                children: r.map(
                  (c) =>
                    new TableCell({
                      shading: {
                        fill: rIdx % 2 === 1 ? 'F8FAFC' : 'FFFFFF',
                        type: ShadingType.CLEAR,
                        color: 'auto',
                      },
                      children: [
                        new Paragraph({
                          children: [
                            new TextRun({
                              text: c,
                              color: '1E293B',
                              size: 18,
                            }),
                          ],
                        }),
                      ],
                    })
                ),
              })
          ),
        ];

        children.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: tableRows,
          })
        );
        children.push(new Paragraph({ spacing: { after: 160 }, children: [] }));
      }
    }

    // Recommendation
    if (sec.recommendation) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 160, after: 80 },
          children: [
            new TextRun({
              text: 'Architectural Recommendation',
              bold: true,
              color: '0F172A',
              size: 22,
            }),
          ],
        })
      );
      children.push(
        new Paragraph({
          spacing: { after: 120 },
          children: [
            new TextRun({
              text: sec.recommendation,
              color: '334155',
              size: 20,
            }),
          ],
        })
      );
    }

    // Business Impact
    if (sec.businessImpact) {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 120 },
          shading: { fill: 'ECFDF5', type: ShadingType.CLEAR, color: 'auto' },
          border: {
            left: { style: BorderStyle.SINGLE, size: 18, color: '059669', space: 8 },
          },
          children: [
            new TextRun({
              text: 'Business Impact: ',
              bold: true,
              color: '047857',
              size: 20,
            }),
            new TextRun({
              text: sec.businessImpact,
              color: '065F46',
              size: 20,
            }),
          ],
        })
      );
    }

    // Executive Takeaway
    if (sec.executiveTakeaway) {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 120 },
          shading: { fill: '0F172A', type: ShadingType.CLEAR, color: 'auto' },
          children: [
            new TextRun({
              text: `Executive Takeaway: ${sec.executiveTakeaway}`,
              bold: true,
              color: 'F1F5F9',
              size: 20,
            }),
          ],
        })
      );
    }

    // Questions
    if (sec.questionsToValidate && sec.questionsToValidate.length > 0) {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 60 },
          children: [
            new TextRun({
              text: 'Questions Worth Validating:',
              bold: true,
              color: '475569',
              size: 20,
            }),
          ],
        })
      );
      for (const q of sec.questionsToValidate) {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: q,
                color: '475569',
                size: 19,
              }),
            ],
          })
        );
      }
    }
  }

  // Create document
  const doc = new Document({
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, 'AI-Revenue-Recovery-Platform-Proposal.docx');
};
