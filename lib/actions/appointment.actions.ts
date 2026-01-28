"use server";

import { revalidatePath } from "next/cache";
import { ID, Query } from "node-appwrite";

import { Appointment, Patient } from "@/types/appwrite.types";

import {
  APPOINTMENT_COLLECTION_ID,
  DATABASE_ID,
  PATIENT_COLLECTION_ID,
  databases,
  messaging,
} from "../appwrite.config";
import { formatDateTime, parseStringify } from "../utils";

const APPOINTMENT_FIELDS = [
  "userId",
  "patientId", 
  "primaryPhysician",
  "schedule",
  "status",
  "reason",
  "note",
  "cancellationReason",
] as const;

type AppointmentField = (typeof APPOINTMENT_FIELDS)[number];

function pickAppointmentFields(input: Record<string, any>) {
  const out: Partial<Record<AppointmentField, any>> = {};
  for (const key of APPOINTMENT_FIELDS) {
    if (input[key] !== undefined) out[key] = input[key];
  }
  return out;
}

function normalizeAppointmentPayload(raw: any) {
  const { patientId, patient, ...rest } = raw ?? {};

  const derivedPatientId =
    (typeof patientId === "string" ? patientId : undefined) ??
    (typeof patient === "string" ? patient : undefined) ??
    patient?.$id ??
    patient?.id;

  const derivedUserId = rest.userId ?? derivedPatientId;

  const merged = {
    ...rest,
    ...(derivedUserId ? { userId: derivedUserId } : {}),
    ...(derivedPatientId ? { patientId: derivedPatientId } : {}),
  };

  return pickAppointmentFields(merged);
}

// CREATE APPOINTMENT
export const createAppointment = async (appointment: CreateAppointmentParams) => {
  try {
    const payload = normalizeAppointmentPayload(appointment);

    if (!payload.patientId) {
      throw new Error("Missing patientId. Appointment must be linked to a patient.");
    }

    const newAppointment = await databases.createDocument(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      ID.unique(),
      payload
    );

    revalidatePath("/admin");
    return parseStringify(newAppointment);
  } catch (error) {
    console.error("An error occurred while creating a new appointment:", error);
  }
};

// GET RECENT APPOINTMENTS 
export const getRecentAppointmentList = async () => {
  try {
    const appointments = await databases.listDocuments(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      [Query.orderDesc("$createdAt")]
    );

    const docs = appointments.documents as Appointment[];

    // 1) collect patientIds
    const patientIds = Array.from(
      new Set(
        docs
          .map((a) => (a as any).patientId)
          .filter((id): id is string => typeof id === "string" && id.length > 0)
      )
    );

    // 2) fetch patients in one query 
    let patientById: Record<string, Patient> = {};
    if (patientIds.length > 0) {
      const patients = await databases.listDocuments(
        DATABASE_ID!,
        PATIENT_COLLECTION_ID!,
        [Query.equal("$id", patientIds)]
      );

      patientById = (patients.documents as Patient[]).reduce((acc, p) => {
        acc[p.$id] = p;
        return acc;
      }, {} as Record<string, Patient>);
    }

    // 3) attach patient object onto each appointment 
    const populatedDocuments = docs.map((a) => {
      const pid = (a as any).patientId as string | undefined;
      return {
        ...a,
        patient: pid ? patientById[pid] ?? null : null,
      };
    });

    const initialCounts = {
      scheduledCount: 0,
      pendingCount: 0,
      cancelledCount: 0,
    };

    const counts = populatedDocuments.reduce((acc, appointment) => {
      switch (appointment.status) {
        case "scheduled":
          acc.scheduledCount++;
          break;
        case "pending":
          acc.pendingCount++;
          break;
        case "cancelled":
          acc.cancelledCount++;
          break;
      }
      return acc;
    }, initialCounts);

    const data = {
      totalCount: appointments.total,
      ...counts,
      documents: populatedDocuments,
    };

    return parseStringify(data);
  } catch (error) {
    console.error(
      "An error occurred while retrieving the recent appointments:",
      error
    );
  }
};

// SEND SMS NOTIFICATION
export const sendSMSNotification = async (userId: string, content: string) => {
  try {
    const message = await messaging.createSms(ID.unique(), content, [], [userId]);
    return parseStringify(message);
  } catch (error) {
    console.error("An error occurred while sending sms:", error);
  }
};

// UPDATE APPOINTMENT
export const updateAppointment = async ({
  appointmentId,
  userId,
  timeZone,
  appointment,
  type,
}: UpdateAppointmentParams) => {
  try {
    const payload = normalizeAppointmentPayload(appointment);

    const updatedAppointment = await databases.updateDocument(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      appointmentId,
      payload
    );

    if (!updatedAppointment) throw Error;

    const smsMessage = `Greetings from CarePulse. ${
      type === "schedule"
        ? `Your appointment is confirmed for ${
            formatDateTime(appointment.schedule!, timeZone).dateTime
          } with Dr. ${appointment.primaryPhysician}`
        : `We regret to inform that your appointment for ${
            formatDateTime(appointment.schedule!, timeZone).dateTime
          } is cancelled. Reason:  ${appointment.cancellationReason}`
    }.`;

    await sendSMSNotification(userId, smsMessage);

    revalidatePath("/admin");
    return parseStringify(updatedAppointment);
  } catch (error) {
    console.error("An error occurred while scheduling an appointment:", error);
  }
};

// GET APPOINTMENT
export const getAppointment = async (appointmentId: string) => {
  try {
    const appointment = await databases.getDocument(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      appointmentId
    );

    return parseStringify(appointment);
  } catch (error) {
    console.error(
      "An error occurred while retrieving the existing patient:",
      error
    );
  }
};
