// Telemetry and Analytics Event Dispatcher
// Follows the Onboarding Excellence Telemetry Taxonomy & Data Contracts

interface TelemetryProperties {
  [key: string]: unknown;
}

class TelemetryService {
  private sessionId: string;
  private userId: string;

  constructor() {
    this.sessionId = 'ses_' + Math.random().toString(36).substring(2, 10);
    this.userId = this.getOrSetUserId();
  }

  private getOrSetUserId(): string {
    try {
      const stored = localStorage.getItem('skillsup_user_id');
      if (stored) return stored;
      const newId = 'usr_' + Math.random().toString(36).substring(2, 12);
      localStorage.setItem('skillsup_user_id', newId);
      return newId;
    } catch {
      return 'usr_anonymous';
    }
  }

  public track(eventName: string, properties: TelemetryProperties = {}): void {
    const payload = {
      event: eventName,
      properties: {
        user_id: this.userId,
        session_id: this.sessionId,
        timestamp_iso: new Date().toISOString(),
        flow_id: 'role_pivot_onboarding_v1',
        flow_version: '1.0.0',
        platform: 'web',
        ...properties,
      },
    };

    // Log to console for local debugging
    if (typeof window !== 'undefined') {
      (window as unknown as { __lastTelemetryEvent?: typeof payload }).__lastTelemetryEvent = payload;
    }

    console.info(`[TELEMETRY] ${eventName}:`, payload);
  }
}

export const telemetry = new TelemetryService();

// Standalone helper for functional call convenience and static regex compatibility
export function trackEvent(eventName: string, properties: TelemetryProperties = {}): void {
  telemetry.track(eventName, properties);
}
