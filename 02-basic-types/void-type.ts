export {};

type ServerLogPayload = {
  eventId: string;
  statusCode: number;
  message: string;
};

class EventLoggerService {
  public static logSystemTelemetry(payload: ServerLogPayload): void {
    const formattedTimestamp = new Date().toISOString();
    console.log(`[${formattedTimestamp}] [STATUS: ${payload.statusCode}] Event ${payload.eventId}: ${payload.message}`);
  }
}

const operationalAlert: ServerLogPayload = {
  eventId: "EVT-9921X",
  statusCode: 200,
  message: "E-commerce transactional checkout cache successfully invalidated."
};

EventLoggerService.logSystemTelemetry(operationalAlert);
