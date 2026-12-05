import { setStorageItem, getStorageItem } from "@/hooks/useStorageState";
import { Friend, Message } from "@/types/types";

const authURL = process.env.EXPO_PUBLIC_API_URL;
const chatURL = process.env.EXPO_PUBLIC_API_CHAT_URL;

export async function signIn(email: string, password: string): Promise<boolean> {
  try {
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch(authURL + "/auth/sign-in", {
      method: 'POST',
      body: formData
    });

    console.log("user service: " + response.ok);

    if (!response.ok) {
      console.error(response.status + ' ' + response.statusText);
      return false;
    }

    const data = await response.json();

    await setStorageItem("token", data.access_token);
    return true;
  }
  catch (error) {
    console.error(error);
    return false;
  }

}

export async function addFriend(email: string, name: string): Promise<boolean> {
  try {
    const response = await fetch(chatURL + "/chat/add-friend?name=" + name + "&email_friend=" + email, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + getStorageItem('token')
      }
    });

    if (!response.ok) {
      console.error(response.status + ' ' + response.statusText);
      return false;
    }

    return true;
  }
  catch (error) {
    console.error(error);
    return false;
  }

}

export async function getMessages(): Promise<Message[]> {
  try {
    const response = await fetch(chatURL + "/chat/get-messages", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + getStorageItem('token')
      }
    });

    if (!response.ok) {
      console.error(response.status + ' ' + response.statusText);
      return [];
    }

    const data = await response.json();
    return data;
  }
  catch (error) {
    console.error(error);
    return [];
  }

}

export async function getContacts(): Promise<Friend[]> {
  try {

    const response = await fetch(chatURL + "/chat/get-contacts", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + getStorageItem('token')
      }
    });

    if (!response.ok) {
      console.debug(response.status + ' ' + response.statusText);
      return [];
    }

    const data = await response.json();
    console.log(JSON.stringify(data));
    return data;
  }
  catch (error) {
    console.error(error);
    return [];
  }

}