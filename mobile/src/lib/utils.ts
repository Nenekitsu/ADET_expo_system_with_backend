import { Alert, Platform } from 'react-native';

// A post as the template backend returns it
export type Post = {
  id: number;
  title: string;
  description: string;
  image: string | null;
};

// Full web address of an image saved by Laravel (needs `php artisan storage:link`)
export const storageUrl = (path?: string | null) =>
  path ? `${process.env.EXPO_PUBLIC_API_URL}/storage/${path}` : undefined;

// Adds a picked image to FormData. Phones need {uri, name, type}, web needs a Blob.
export async function appendImage(formData: FormData, uri: string, field = 'image') {
  if (Platform.OS === 'web') {
    const blob = await (await fetch(uri)).blob();
    (formData as any).append(field, blob, 'post.jpg');
  } else {
    const name = uri.split('/').pop() || 'post.jpg';
    formData.append(field, { uri, name, type: 'image/jpeg' } as any);
  }
}

// Alert.alert with buttons does nothing on web, so use window.confirm there
export function confirmAction(title: string, message: string, onConfirm: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: onConfirm },
  ]);
}

// Shows a message (success or error). Runs onOk after the user taps OK.
export function notify(title: string, message: string, onOk?: () => void) {
  if (Platform.OS === 'web') {
    window.alert(`${title}\n\n${message}`);
    onOk?.();
    return;
  }
  Alert.alert(title, message, [{ text: 'OK', onPress: onOk }]);
}
