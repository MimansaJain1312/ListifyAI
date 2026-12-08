import os
import sys
import re
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
)

def build_pdf():
    md_path = "/Users/mimansajain/Desktop/FYP Project/OmniList_AI_Project_Plan.md"
    pdf_path = "/Users/mimansajain/Desktop/FYP Project/OmniList_AI_Project_Plan.pdf"
    artifact_pdf_path = "/Users/mimansajain/.gemini/antigravity/brain/30e5dd98-79f8-4e00-baf5-47b2a24ca89a/OmniList_AI_Project_Plan.pdf"

    with open(md_path, "r", encoding="utf-8") as f:
        content = f.read()

    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        rightMargin=0.5*inch,
        leftMargin=0.5*inch,
        topMargin=0.5*inch,
        bottomMargin=0.5*inch
    )

    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#0B0F17'),
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#7C3AED'),
        spaceAfter=15
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=18,
        textColor=colors.HexColor('#2563EB'),
        spaceBefore=14,
        spaceAfter=6,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=15,
        textColor=colors.HexColor('#0B0F17'),
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#1F2937'),
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor('#1F2937'),
        leftIndent=12,
        spaceAfter=3
    )

    meta_style = ParagraphStyle(
        'Meta_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=14,
        textColor=colors.HexColor('#374151')
    )

    cell_style = ParagraphStyle(
        'Cell_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor('#1F2937')
    )

    cell_header_style = ParagraphStyle(
        'Cell_Header',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        textColor=colors.white
    )

    story = []

    # Title & Subtitle
    story.append(Paragraph("Project Roadmap: OmniList AI", title_style))
    story.append(Paragraph("Universal Multimodal Multi-Agent E-Commerce Listing & Marketing Engine", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#7C3AED'), spaceAfter=12))

    lines = content.splitlines()
    in_table = False
    table_lines = []

    for line in lines:
        line_str = line.strip()
        if not line_str:
            continue

        if line_str.startswith("# Project Roadmap"):
            continue
        if line_str.startswith("### Universal Multimodal"):
            continue

        # Meta block
        if line_str.startswith("**Project Name**:") or line_str.startswith("**Target Platforms**:") or line_str.startswith("**Product Scope**:") or line_str.startswith("**Core Stack**"):
            # formatted text
            formatted = line_str.replace("**", "<b>", 1).replace("**", "</b>", 1)
            formatted = formatted.replace("**", "<b>").replace("**", "</b>")
            story.append(Paragraph(formatted, meta_style))
            continue

        if line_str == "---":
            story.append(Spacer(1, 4))
            story.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#E5E7EB'), spaceBefore=4, spaceAfter=8))
            continue

        # Tables
        if line_str.startswith("|"):
            in_table = True
            table_lines.append(line_str)
            continue
        else:
            if in_table and table_lines:
                # Process collected table
                rows = []
                for idx, tl in enumerate(table_lines):
                    if "---" in tl:
                        continue
                    cols = [c.strip() for c in tl.split("|")[1:-1]]
                    if not cols:
                        continue
                    if idx == 0:
                        row_p = [Paragraph(f"<b>{c}</b>", cell_header_style) for c in cols]
                    else:
                        row_p = [Paragraph(c.replace("**", "<b>").replace("**", "</b>"), cell_style) for c in cols]
                    rows.append(row_p)

                if rows:
                    col_widths = [1.1*inch, 1.4*inch, 1.1*inch, 1.7*inch, 1.7*inch]
                    t = Table(rows, colWidths=col_widths)
                    t.setStyle(TableStyle([
                        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#2563EB')),
                        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
                        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
                        ('VALIGN', (0,0), (-1,-1), 'TOP'),
                        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
                        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#94A3B8')),
                        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')]),
                        ('TOPPADDING', (0,0), (-1,-1), 5),
                        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
                        ('LEFTPADDING', (0,0), (-1,-1), 5),
                        ('RIGHTPADDING', (0,0), (-1,-1), 5),
                    ]))
                    story.append(Spacer(1, 6))
                    story.append(t)
                    story.append(Spacer(1, 8))
                table_lines = []
                in_table = False

        # Headings
        if line_str.startswith("## "):
            text = line_str[3:].strip()
            story.append(Paragraph(text, h1_style))
            continue

        if line_str.startswith("### "):
            text = line_str[4:].strip()
            story.append(Paragraph(text, h2_style))
            continue

        # Code block representation
        if line_str.startswith("Phase 1:") or line_str.startswith("└── Phase") or line_str.startswith("```"):
            if line_str.startswith("```"):
                continue
            p_text = f"<font face='Courier' color='#1E293B'>{line_str}</font>"
            story.append(Paragraph(p_text, body_style))
            continue

        # Bullet points
        if line_str.startswith("* ") or line_str.startswith("- "):
            raw_text = line_str[2:].strip()
            # bold tags formatting
            formatted = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', raw_text)
            story.append(Paragraph(f"• {formatted}", bullet_style))
            continue

        # Sub-bullets
        if line_str.startswith("  * ") or line_str.startswith("  - "):
            raw_text = line_str[4:].strip()
            formatted = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', raw_text)
            story.append(Paragraph(f"&nbsp;&nbsp;&nbsp;&nbsp;- {formatted}", bullet_style))
            continue

        # Regular paragraph
        formatted = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', line_str)
        story.append(Paragraph(formatted, body_style))

    # Build PDF
    doc.build(story)
    print(f"Generated PDF successfully at {pdf_path}")

    # Copy to artifact folder if possible
    import shutil
    os.makedirs(os.path.dirname(artifact_pdf_path), exist_ok=True)
    shutil.copy(pdf_path, artifact_pdf_path)
    print(f"Copied PDF to artifact path {artifact_pdf_path}")

if __name__ == "__main__":
    build_pdf()
