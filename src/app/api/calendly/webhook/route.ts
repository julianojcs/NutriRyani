import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

// Webhook endpoint para receber eventos do Calendly
// Configure este URL no painel do Calendly: https://developer.calendly.com/

export async function POST(request: NextRequest) {
  try {
    // Verificar assinatura do webhook (se configurado)
    const webhookSignature = request.headers.get("Calendly-Webhook-Signature")

    const payload = await request.json()

    // Log para debug
    console.log("Calendly webhook received:", JSON.stringify(payload, null, 2))

    const { event, payload: eventData } = payload

    const db = await getDatabase()

    if (event === "invitee.created") {
      // Novo agendamento criado
      const invitee = eventData.invitee || eventData
      const scheduledEvent = eventData.scheduled_event || eventData.event || {}

      const startTime = scheduledEvent.start_time || invitee.start_time
      const endTime = scheduledEvent.end_time || invitee.end_time

      const appointment: any = {
        calendlyEventId: scheduledEvent.uri || eventData.uri,
        calendlyInviteeId: invitee.uri,
        patientId: null,
        patientName: invitee.name || invitee.invitee_name || "Visitante",
        patientEmail: invitee.email || invitee.invitee_email,
        date: startTime ? new Date(startTime).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
        time: startTime ? new Date(startTime).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "00:00",
        endTime: endTime ? new Date(endTime).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : null,
        type: scheduledEvent.name || scheduledEvent.event_type?.name || "Consulta",
        status: "scheduled",
        notes: invitee.text_reminder_number ? `Telefone: ${invitee.text_reminder_number}` : "",
        location: scheduledEvent.location?.location || "A definir",
        source: "calendly",
        createdAt: new Date(),
        updatedAt: new Date()
      }

      // Verificar se o paciente existe pelo email
      const patient = await db.collection("patients").findOne({
        email: appointment.patientEmail
      })

      if (patient) {
        appointment.patientId = patient._id.toString()
      }

      // Verificar se já existe esse agendamento
      const existing = await db.collection("appointments").findOne({
        calendlyEventId: appointment.calendlyEventId
      })

      if (!existing) {
        await db.collection("appointments").insertOne(appointment)
        console.log("Agendamento Calendly criado:", appointment)
      }

    } else if (event === "invitee.canceled") {
      // Agendamento cancelado
      const invitee = eventData.invitee || eventData
      const scheduledEvent = eventData.scheduled_event || eventData.event || {}

      const eventUri = scheduledEvent.uri || eventData.uri

      await db.collection("appointments").updateOne(
        { calendlyEventId: eventUri },
        {
          $set: {
            status: "cancelled",
            cancelReason: invitee.cancellation?.reason || "Cancelado via Calendly",
            updatedAt: new Date()
          }
        }
      )
      console.log("Agendamento Calendly cancelado:", eventUri)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Erro no webhook Calendly:", error)
    return NextResponse.json(
      { error: "Erro ao processar webhook" },
      { status: 500 }
    )
  }
}

// Permitir verificação GET do webhook
export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "Calendly webhook endpoint"
  })
}
