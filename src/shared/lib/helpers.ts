export const getFileType = (file: string | null) => {
    if (!file) return null;

    const ext = file.split('.').pop()?.toLowerCase();

    if (!ext) return null;

    if (ext === 'mp4') return 'video';
    if (['jpg', 'jpeg', 'png', 'webp'].includes(ext)) return 'image';

    return null;
};