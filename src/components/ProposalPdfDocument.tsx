import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Svg,
  Rect,
} from '@react-pdf/renderer';
import { PROPOSAL_METADATA, PROPOSAL_SECTIONS } from '../data/proposalData';

// Styles for Executive PDF Document
const styles = StyleSheet.create({
  // Cover Page Styles
  coverPage: {
    padding: 40,
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
    position: 'relative',
  },
  coverHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 20,
    borderBottomWidth: 1.5,
    borderBottomColor: '#EE5223',
    marginBottom: 35,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoTextPrimary: {
    fontSize: 22,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
  },
  logoTextOrange: {
    fontSize: 22,
    fontFamily: 'Helvetica-Bold',
    color: '#EE5223',
  },
  logoTagline: {
    fontSize: 7,
    fontFamily: 'Helvetica-Bold',
    color: '#64748B',
    letterSpacing: 1.5,
    marginTop: 2,
  },
  coverBadge: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#D97706',
    backgroundColor: '#FEF3C7',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    textTransform: 'uppercase',
  },
  coverTitleBlock: {
    marginTop: 15,
    marginBottom: 25,
  },
  coverDocumentType: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: '#EE5223',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  coverTitle: {
    fontSize: 32,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    lineHeight: 1.2,
    marginBottom: 10,
  },
  coverSubtitle: {
    fontSize: 15,
    fontFamily: 'Helvetica',
    color: '#475569',
    lineHeight: 1.4,
  },
  quoteBox: {
    backgroundColor: '#F8FAFC',
    borderLeftWidth: 4,
    borderLeftColor: '#EE5223',
    padding: 16,
    borderRadius: 4,
    marginVertical: 20,
  },
  quoteText: {
    fontSize: 11,
    fontFamily: 'Helvetica-Oblique',
    color: '#334155',
    lineHeight: 1.5,
  },
  metadataGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#F1F5F9',
    padding: 18,
    borderRadius: 6,
    marginVertical: 20,
    gap: 15,
  },
  metadataItem: {
    width: '45%',
    marginBottom: 8,
  },
  metadataLabel: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 3,
  },
  metadataValue: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
  },
  confidentialBox: {
    marginTop: 25,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  confidentialTitle: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  confidentialText: {
    fontSize: 8,
    fontFamily: 'Helvetica',
    color: '#64748B',
    lineHeight: 1.4,
  },

  // Standard Page Styles
  page: {
    paddingTop: 55,
    paddingBottom: 55,
    paddingHorizontal: 40,
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#1E293B',
    lineHeight: 1.5,
  },
  header: {
    position: 'absolute',
    top: 25,
    left: 40,
    right: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.8,
    borderBottomColor: '#CBD5E1',
    paddingBottom: 6,
  },
  headerLeft: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
  },
  headerRight: {
    fontSize: 8,
    fontFamily: 'Helvetica',
    color: '#64748B',
  },
  footer: {
    position: 'absolute',
    bottom: 25,
    left: 40,
    right: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 0.8,
    borderTopColor: '#CBD5E1',
    paddingTop: 6,
  },
  footerLeft: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#EE5223',
  },
  footerCenter: {
    fontSize: 8,
    fontFamily: 'Helvetica',
    color: '#64748B',
  },
  footerRight: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
  },

  // Section Component Styles
  sectionContainer: {
    marginBottom: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    borderBottomWidth: 1.5,
    borderBottomColor: '#EE5223',
    paddingBottom: 6,
    marginBottom: 12,
  },
  sectionNumber: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    color: '#EE5223',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
  },
  sectionSubtitle: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },

  // Content Blocks
  observationBox: {
    backgroundColor: '#FFFBEB',
    borderLeftWidth: 3,
    borderLeftColor: '#D97706',
    padding: 10,
    borderRadius: 4,
    marginBottom: 12,
  },
  observationTitle: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#B45309',
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  observationText: {
    fontSize: 9.5,
    fontFamily: 'Helvetica-Oblique',
    color: '#78350F',
    lineHeight: 1.4,
  },

  subheading: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 8,
    marginBottom: 4,
  },
  paragraph: {
    fontSize: 9.5,
    fontFamily: 'Helvetica',
    color: '#334155',
    lineHeight: 1.5,
    marginBottom: 8,
  },

  // Table Styles
  tableContainer: {
    marginVertical: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  tableCaption: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-Bold',
    color: '#475569',
    backgroundColor: '#F8FAFC',
    padding: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  tableRowHeader: {
    flexDirection: 'row',
    backgroundColor: '#0F172A',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  tableHeaderCell: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  tableCell: {
    fontSize: 8.5,
    fontFamily: 'Helvetica',
    color: '#1E293B',
    lineHeight: 1.3,
  },

  // Strategic Callout Box
  calloutBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 4,
    padding: 10,
    marginVertical: 10,
  },
  calloutTitle: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-Bold',
    color: '#EE5223',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  calloutText: {
    fontSize: 9,
    fontFamily: 'Helvetica',
    color: '#334155',
    lineHeight: 1.4,
  },

  // Business Impact Box
  impactBox: {
    backgroundColor: '#ECFDF5',
    borderLeftWidth: 3,
    borderLeftColor: '#059669',
    padding: 10,
    borderRadius: 4,
    marginVertical: 8,
  },
  impactTitle: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#047857',
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  impactText: {
    fontSize: 9,
    fontFamily: 'Helvetica',
    color: '#065F46',
    lineHeight: 1.4,
  },

  // Takeaway Box
  takeawayBox: {
    backgroundColor: '#0F172A',
    padding: 10,
    borderRadius: 4,
    marginVertical: 8,
  },
  takeawayText: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#F1F5F9',
    lineHeight: 1.4,
  },

  // Questions List
  questionsContainer: {
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 0.8,
    borderTopColor: '#E2E8F0',
  },
  questionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  bullet: {
    fontSize: 10,
    color: '#EE5223',
    marginRight: 5,
  },
  questionText: {
    fontSize: 8.5,
    fontFamily: 'Helvetica',
    color: '#475569',
    flex: 1,
  },

  // Table of Contents Page Styles
  tocItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: '#F1F5F9',
  },
  tocNumber: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: '#EE5223',
    width: 25,
  },
  tocTitle: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    flex: 1,
  },
  tocSubtitle: {
    fontSize: 8,
    fontFamily: 'Helvetica',
    color: '#64748B',
  },
});

// Shine Dezign Brand Logo Component for React-PDF
const ShineDezignPdfLogo = () => (
  <View style={styles.logoContainer}>
    <Svg width="40" height="35" viewBox="0 0 110 100">
      {/* Top Left Diamond - Orange */}
      <Rect
        x="18"
        y="12"
        width="32"
        height="32"
        rx="4"
        transform="rotate(45 34 28)"
        fill="#EE5223"
      />
      {/* Bottom Left Diamond - Dark */}
      <Rect
        x="18"
        y="52"
        width="32"
        height="32"
        rx="4"
        transform="rotate(45 34 68)"
        fill="#1E293B"
      />
      {/* Right Diamond - Orange */}
      <Rect
        x="52"
        y="32"
        width="32"
        height="32"
        rx="4"
        transform="rotate(45 68 48)"
        fill="#EE5223"
      />
    </Svg>
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <Text style={styles.logoTextPrimary}>shine</Text>
        <Text style={styles.logoTextOrange}>dezign</Text>
      </View>
      <Text style={styles.logoTagline}>DEZIGN YOUR DREAMS</Text>
    </View>
  </View>
);

export const ProposalPdfDocument: React.FC = () => {
  return (
    <Document
      title="AI Revenue Recovery Platform - Shine Dezign Strategic Proposal"
      author="Shine Dezign Infonet (P) Ltd."
      subject="Product Engineering & Solution Architecture Proposal"
      keywords="AI, Revenue Recovery, SaaS, Architecture, ServiceTitan, Shine Dezign"
    >
      {/* PAGE 1: EXECUTIVE COVER PAGE */}
      <Page size="A4" style={styles.coverPage}>
        {/* Cover Header */}
        <View style={styles.coverHeader}>
          <ShineDezignPdfLogo />
          <Text style={styles.coverBadge}>Confidential Enterprise Proposal</Text>
        </View>

        {/* Title Block */}
        <View style={styles.coverTitleBlock}>
          <Text style={styles.coverDocumentType}>
            Product Engineering & Solution Architecture
          </Text>
          <Text style={styles.coverTitle}>{PROPOSAL_METADATA.title}</Text>
          <Text style={styles.coverSubtitle}>{PROPOSAL_METADATA.subtitle}</Text>
        </View>

        {/* Executive Quote Box */}
        <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>"{PROPOSAL_METADATA.executiveQuote}"</Text>
        </View>

        {/* Metadata Grid */}
        <View style={styles.metadataGrid}>
          <View style={styles.metadataItem}>
            <Text style={styles.metadataLabel}>Prepared For</Text>
            <Text style={styles.metadataValue}>{PROPOSAL_METADATA.preparedFor}</Text>
          </View>
          <View style={styles.metadataItem}>
            <Text style={styles.metadataLabel}>Prepared By</Text>
            <Text style={styles.metadataValue}>{PROPOSAL_METADATA.preparedBy}</Text>
          </View>
          <View style={styles.metadataItem}>
            <Text style={styles.metadataLabel}>Division</Text>
            <Text style={styles.metadataValue}>{PROPOSAL_METADATA.division}</Text>
          </View>
          <View style={styles.metadataItem}>
            <Text style={styles.metadataLabel}>Date & Release</Text>
            <Text style={styles.metadataValue}>
              {PROPOSAL_METADATA.date} | {PROPOSAL_METADATA.version}
            </Text>
          </View>
        </View>

        {/* Confidentiality Notice */}
        <View style={styles.confidentialBox}>
          <Text style={styles.confidentialTitle}>Confidentiality & Usage Notice</Text>
          <Text style={styles.confidentialText}>
            {PROPOSAL_METADATA.confidentialityNotice}
          </Text>
        </View>
      </Page>

      {/* PAGE 2: TABLE OF CONTENTS & ARCHITECTURAL SUMMARY */}
      <Page size="A4" style={styles.page}>
        {/* Running Header */}
        <View style={styles.header} fixed>
          <Text style={styles.headerLeft}>
            Shine Dezign Infonet (P) Ltd. | Strategic Architecture
          </Text>
          <Text style={styles.headerRight}>AI Revenue Recovery Platform</Text>
        </View>

        {/* Table of Contents Heading */}
        <View style={{ marginBottom: 15, marginTop: 10 }}>
          <Text style={{ fontSize: 18, fontFamily: 'Helvetica-Bold', color: '#0F172A' }}>
            Executive Table of Contents
          </Text>
          <Text style={{ fontSize: 9, fontFamily: 'Helvetica', color: '#64748B', marginTop: 2 }}>
            Complete 14-Section Product Engineering Blueprint
          </Text>
        </View>

        {/* List of Sections */}
        <View style={{ marginBottom: 20 }}>
          {PROPOSAL_SECTIONS.map((sec) => (
            <View key={sec.id} style={styles.tocItem}>
              <Text style={styles.tocNumber}>{sec.number}</Text>
              <Text style={styles.tocTitle}>{sec.title}</Text>
              {sec.subtitle && (
                <Text style={styles.tocSubtitle}>{sec.subtitle}</Text>
              )}
            </View>
          ))}
        </View>

        {/* Executive Overview Note */}
        <View style={styles.calloutBox} wrap={false}>
          <Text style={styles.calloutTitle}>Senior Partner Editorial Note</Text>
          <Text style={styles.calloutText}>
            This proposal preserves the author's core strategic insights while structuring every technical recommendation around long-term SaaS business metrics: gross margin expansion, zero client-code-forking, rapid tenant onboarding, and model-independent AI architecture.
          </Text>
        </View>

        {/* Running Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerLeft}>
            Confidential | Shine Dezign Infonet (P) Ltd.
          </Text>
          <Text style={styles.footerCenter}>Doc Ref: SD-AIRR-2026-V2</Text>
          <Text
            style={styles.footerRight}
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>

      {/* PAGES 3+: PROPOSAL CONTENT SECTIONS (01 - 14) */}
      <Page size="A4" style={styles.page}>
        {/* Running Header */}
        <View style={styles.header} fixed>
          <Text style={styles.headerLeft}>
            Shine Dezign Infonet (P) Ltd. | Product Engineering
          </Text>
          <Text style={styles.headerRight}>AI Revenue Recovery Platform Proposal</Text>
        </View>

        {/* Render each proposal section */}
        {PROPOSAL_SECTIONS.map((sec) => (
          <View key={sec.id} style={styles.sectionContainer} wrap={false}>
            {/* Section Header */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionNumber}>{sec.number}</Text>
              <Text style={styles.sectionTitle}>{sec.title}</Text>
            </View>

            {sec.subtitle && (
              <Text style={styles.sectionSubtitle}>{sec.subtitle}</Text>
            )}

            {/* Strategic Observation */}
            {sec.executiveObservation && (
              <View style={styles.observationBox}>
                <Text style={styles.observationTitle}>Strategic Observation</Text>
                <Text style={styles.observationText}>
                  "{sec.executiveObservation}"
                </Text>
              </View>
            )}

            {/* Assessment */}
            {sec.assessment && (
              <View style={{ marginBottom: 8 }}>
                <Text style={styles.subheading}>Strategic Assessment</Text>
                <Text style={styles.paragraph}>{sec.assessment}</Text>
              </View>
            )}

            {/* Callout Box */}
            {sec.calloutBox && (
              <View style={styles.calloutBox}>
                <Text style={styles.calloutTitle}>{sec.calloutBox.title}</Text>
                <Text style={styles.calloutText}>{sec.calloutBox.text}</Text>
              </View>
            )}

            {/* Tables */}
            {sec.tables &&
              sec.tables.map((tbl, tIdx) => (
                <View key={tIdx} style={styles.tableContainer}>
                  {tbl.caption && (
                    <Text style={styles.tableCaption}>{tbl.caption}</Text>
                  )}
                  <View style={styles.tableRowHeader}>
                    {tbl.headers.map((h, hIdx) => (
                      <Text
                        key={hIdx}
                        style={[
                          styles.tableHeaderCell,
                          { width: `${100 / tbl.headers.length}%` },
                        ]}
                      >
                        {h}
                      </Text>
                    ))}
                  </View>
                  {tbl.rows.map((row, rIdx) => (
                    <View
                      key={rIdx}
                      style={[
                        styles.tableRow,
                        {
                          backgroundColor:
                            rIdx % 2 === 1 ? '#F8FAFC' : '#FFFFFF',
                        },
                      ]}
                    >
                      {row.map((cell, cIdx) => (
                        <Text
                          key={cIdx}
                          style={[
                            styles.tableCell,
                            { width: `${100 / row.length}%` },
                          ]}
                        >
                          {cell}
                        </Text>
                      ))}
                    </View>
                  ))}
                </View>
              ))}

            {/* Recommendation */}
            {sec.recommendation && (
              <View style={{ marginVertical: 6 }}>
                <Text style={styles.subheading}>Architectural Recommendation</Text>
                <Text style={styles.paragraph}>{sec.recommendation}</Text>
              </View>
            )}

            {/* Business Impact */}
            {sec.businessImpact && (
              <View style={styles.impactBox}>
                <Text style={styles.impactTitle}>Business Impact</Text>
                <Text style={styles.impactText}>{sec.businessImpact}</Text>
              </View>
            )}

            {/* Executive Takeaway */}
            {sec.executiveTakeaway && (
              <View style={styles.takeawayBox}>
                <Text style={styles.takeawayText}>
                  Executive Takeaway: {sec.executiveTakeaway}
                </Text>
              </View>
            )}

            {/* Questions to Validate */}
            {sec.questionsToValidate && sec.questionsToValidate.length > 0 && (
              <View style={styles.questionsContainer}>
                <Text style={styles.subheading}>Questions Worth Validating</Text>
                {sec.questionsToValidate.map((q, qIdx) => (
                  <View key={qIdx} style={styles.questionItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.questionText}>{q}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}

        {/* Running Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerLeft}>
            Confidential | Shine Dezign Infonet (P) Ltd.
          </Text>
          <Text style={styles.footerCenter}>Doc Ref: SD-AIRR-2026-V2</Text>
          <Text
            style={styles.footerRight}
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
};
