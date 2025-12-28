import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

// API para sincronizar agendamentos do Calendly manualmente
// Requer API key do Calendly configurada

export async function POST(request: NextRequest) {
  try {
    const calendlyApiKey = process.env.CALENDLY_API_KEY

    if (!calendlyApiKey) {
      return NextResponse.json(
        { error: "CALENDLY_API_KEY não configurada" },
        { status: 400 }
      )
    }

    // Buscar usuário do Calendly
    const userResponse = await fetch("https://api.calendly.com/users/me", {
      headers: {
        "Authorization": `Bearer ${calendlyApiKey}`,
        "Content-Type": "application/json"
      }
    })

    if (!userResponse.ok) {
      return NextResponse.json(
        { error: "Erro ao conectar com Calendly" },
        { status: 401 }
      )
    }

    const userData = await userResponse.json()
    const userUri = userData.resource.uri

    // Buscar eventos agendados
    const today = new Date()
    const oneMonthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
    const oneMonthAhead = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)

    const eventsResponse = await fetch(
      `https://api.calendly.com/scheduled_events?user=${encodeURIComponent(userUri)}&min_start_time=${oneMonthAgo.toISOString()}&max_start_time=${oneMonthAhead.toISOString()}&status=active`,
      {
        headers: {
          "Authorization": `Bearer ${calendlyApiKey}`,
          "Content-Type": "application/json"
        }
      }
    )

    if (!eventsResponse.ok) {
      return NextResponse.json(
        { error: "Erro ao buscar eventos" },
        { status: 500 }
      )
    }

    const eventsData = await eventsResponse.json()
    const db = await getDatabase()

    let synced = 0
    let skipped = 0

    for (const event of eventsData.collection || []) {
      // Buscar invitees do evento
      const inviteesResponse = await fetch(
        `${event.uri}/invitees`,
        {
          headers: {
            "Authorization": `Bearer ${calendlyApiKey}`,
            "Content-Type": "application/json"
          }
        }
      )

      if (!inviteesResponse.ok) continue

      const inviteesData = await inviteesResponse.json()
      const invitee = inviteesData.collection?.[0]

      if (!invitee) continue

      // Verificar se já existe
      const existing = await db.collection("appointments").findOne({
        calendlyEventId: event.uri
      })

      if (existing) {
        skipped++
        continue
      }

      const startTime = new Date(event.start_time)
      const endTime = new Date(event.end_time)

      const appointment: any = {
        calendlyEventId: event.uri,
        calendlyInviteeId: invitee.uri,
        patientId: null,
        patientName: invitee.name || "Visitante",
        patientEmail: invitee.email,
        date: startTime.toISOString().split("T")[0],
        time: startTime.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        endTime: endTime.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        type: event.name || "Consulta",
        status: event.status === "active" ? "scheduled" : "cancelled",
        notes: "",
        location: event.location?.location || "A definir",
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

      await db.collection("appointments").insertOne(appointment)
      synced++
    }

    return NextResponse.json({
      message: "Sincronização concluída",
      synced,
      skipped,
      total: eventsData.collection?.length || 0
    })
  } catch (error) {
    console.error("Erro na sincronização Calendly:", error)
    return NextResponse.json(
      { error: "Erro na sincronização" },
      { status: 500 }
    )
  }
}
