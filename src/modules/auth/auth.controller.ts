import { Request, Response } from "express";
import * as service from "./auth.service";
import { sendPushNotification, sendMulticastNotification } from "../../common/services/firebase.service";

export const register = async (req: Request, res: Response) => {
  try {
    await service.registerUser(req.body);
    res.json({ message: "Registered. Wait for approval" });
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = await service.loginUser(
      req.body.phone,
      req.body.password
    );
    console.log(`User logged in successfully: Phone = ${req.body.phone}, User ID = ${data.user.id}`);
    res.json(data);
  } catch (e: any) {
    console.error(`Login failed for Phone = ${req.body.phone}:`, e.message);
    res.status(400).json({ message: e.message });
  }
};

export const profile = async (req: any, res: Response) => {
  try {
    const user = await service.getUserById(req.user.id);
    res.json(user);
  } catch (e: any) {
    res.status(404).json({ message: e.message });
  }
};

export const updateFcmToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user.id; // From authenticate middleware
    const { fcmToken } = req.body;
    
    await service.updateFcmToken(userId, fcmToken);
    res.status(200).json({ message: "FCM token updated successfully" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const sendTestNotification = async (req: Request, res: Response) => {
  try {
    const { fcmToken, title, body } = req.body || {};
    
    const notificationTitle = title || "Test Notification";
    const notificationBody = body || "This is a test push notification from your Cafe backend!";

    if (fcmToken) {
      await sendPushNotification(fcmToken, notificationTitle, notificationBody);
      return res.json({ message: "Test notification sent successfully to single device", token: fcmToken });
    }

    // No token provided, broadcast to all registered devices in the database
    const users = await service.getAllUsersWithFcmToken();
    const tokens = users.map(u => u.fcmToken).filter(Boolean) as string[];

    if (tokens.length === 0) {
      return res.status(404).json({ message: "No users found with an FCM token in database" });
    }

    console.log(`Sending multicast test notification to ${tokens.length} device(s)...`);
    await sendMulticastNotification(tokens, notificationTitle, notificationBody);

    res.json({
      message: `Test notification sent successfully to ${tokens.length} device(s)`,
      tokens
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

