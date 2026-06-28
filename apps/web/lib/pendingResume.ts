const KEY = "pendingResume";

export function savePendingResume(file: File) {
    return new Promise<void>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            sessionStorage.setItem(
                KEY,
                JSON.stringify({
                    name: file.name,
                    type: file.type,
                    data: reader.result, // base64 data URL
                })
            );
            resolve();
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export function getPendingResume(): File | null {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;

    const { name, type, data } = JSON.parse(raw);
    const byteString = atob(data.split(",")[1]);
    const bytes = new Uint8Array(byteString.length);
    for (let i = 0; i < byteString.length; i++) {
        bytes[i] = byteString.charCodeAt(i);
    }

    return new File([bytes], name, { type });
}

export function clearPendingResume() {
    sessionStorage.removeItem(KEY);
}