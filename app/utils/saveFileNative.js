export async function savePdfNative(filename, base64Data) {
  // This helper is intentionally dynamic-imported by the web code to avoid bundling @capacitor in web builds.
  try {
    const { Filesystem, Directory } = await import('@capacitor/filesystem');
    const { Share } = await import('@capacitor/share');
    // write file to data directory
    await Filesystem.writeFile({
      path: filename,
      data: base64Data,
      directory: Directory.Documents
    });
    // share the saved file
    await Share.share({
      title: 'Financial Dashboard PDF',
      text: 'Saved PDF from Financial Dashboard',
      url: `filesystem:document://${filename}`
    });
    return { success: true };
  } catch (err) {
    console.error('Native save error', err);
    return { success: false, error: String(err) };
  }
}
