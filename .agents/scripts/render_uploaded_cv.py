from pathlib import Path

import pymupdf

source = Path("attached_assets/Mohamad_Elyoussef_CV_1792272650996.pdf")
output = Path(".agents/outputs/uploaded_cv")
output.mkdir(parents=True, exist_ok=True)

document = pymupdf.open(source)
print(f"Pages: {document.page_count}")
print(f"Metadata: {document.metadata}")

for page_number, page in enumerate(document, start=1):
    image = page.get_pixmap(matrix=pymupdf.Matrix(1.5, 1.5), alpha=False)
    destination = output / f"page-{page_number}.png"
    image.save(destination)
    print(f"Rendered page {page_number}: {destination} ({image.width}x{image.height})")
