# Podcast edit source (temporary)

Original file: podcast-edit-preview.mp4 (3440131 bytes)
SHA256: 26c29dab23d82ca1ea2cab31a4467b95e40c8961fe37b7a7a8224c0d9f64e27e
Base64 chunks: 6 files part-00.b64 .. part-05.b64 in this folder, in order, no newlines inside chunks.

Reconstruct:
curl -sL https://raw.githubusercontent.com/a28902474-cell/Toolforge/podcast-edit-source/podcast-source/part-00.b64 > all.b64
# repeat/append each part in order, then:
base64 -d all.b64 > podcast-edit-preview.mp4
sha256sum podcast-edit-preview.mp4  # must match above
