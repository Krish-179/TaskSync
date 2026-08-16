export default async function downloadFile(url, filename) {
  const res = await fetch(url);
  const blob = await res.blob();

  const blobUrl = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  a.click();

  window.URL.revokeObjectURL(blobUrl);
}
