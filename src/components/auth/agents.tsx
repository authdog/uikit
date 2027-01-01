"use client"

import { Bot } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  PanelBadge,
  PanelEmpty,
  PanelFrame,
  PanelHeader,
  PanelRow,
  PanelSection,
} from "@/components/auth/panel-frame"

export type Agent = {
  id: string
  name: string
  owner?: string
  /** Tools the agent may call, as `server/tool` or `server/*`. */
  allowedTools: string[]
  suspended?: boolean
}

export type AgentApproval = {
  id: string
  agentName: string
  tool: string
  /** When the agent asked, already formatted. */
  requestedAt: string
}

const DEFAULT_AGENTS: Agent[] = [
  {
    id: "support",
    name: "Support assistant",
    owner: "Priya Nair",
    allowedTools: ["crm/read_contact", "crm/update_contact"],
  },
  {
    id: "reports",
    name: "Report builder",
    owner: "Tomás Ruiz",
    allowedTools: ["warehouse/*"],
    suspended: true,
  },
]

const DEFAULT_APPROVALS: AgentApproval[] = [
  {
    id: "1",
    agentName: "Support assistant",
    tool: "crm/update_contact",
    requestedAt: "2 minutes ago",
  },
]

export type AgentsProps = {
  title?: string
  description?: string
  agents?: Agent[]
  approvals?: AgentApproval[]
  addLabel?: string
  className?: string
  onAdd?: () => void | Promise<void>
  /** Pass the agent back in `agents` with its new `suspended` value. */
  onSuspend?: (id: string, suspended: boolean) => void | Promise<void>
  onDecide?: (
    approvalId: string,
    decision: "approve" | "deny",
  ) => void | Promise<void>
}

export function Agents({
  title = "AI agents",
  description = "Agents that act in this organization, and what they may call.",
  agents = DEFAULT_AGENTS,
  approvals = DEFAULT_APPROVALS,
  addLabel = "Add agent",
  className,
  onAdd,
  onSuspend,
  onDecide,
}: AgentsProps) {
  const [decided, setDecided] = useState<string[]>([])
  const [pending, setPending] = useState<string | null>(null)
  const waiting = approvals.filter((item) => !decided.includes(item.id))

  async function decide(id: string, decision: "approve" | "deny") {
    setPending(id)
    try {
      await onDecide?.(id, decision)
      setDecided((ids) => [...ids, id])
    } finally {
      setPending(null)
    }
  }

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description}>
        {onAdd ? (
          <Button type="button" size="sm" onClick={() => void onAdd()}>
            {addLabel}
          </Button>
        ) : null}
      </PanelHeader>
      <PanelSection
        title="Waiting for approval"
        description="These tool calls do not run until someone approves them."
      >
        <ul className="grid gap-2">
          {waiting.map((item) => (
            <PanelRow
              key={item.id}
              title={<span className="font-mono text-xs">{item.tool}</span>}
              detail={`${item.agentName} · ${item.requestedAt}`}
            >
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={pending !== null}
                aria-label={`Deny ${item.tool} for ${item.agentName}`}
                onClick={() => void decide(item.id, "deny")}
              >
                Deny
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={pending !== null}
                aria-label={`Approve ${item.tool} for ${item.agentName}`}
                onClick={() => void decide(item.id, "approve")}
              >
                Approve
              </Button>
            </PanelRow>
          ))}
          {waiting.length === 0 ? (
            <PanelEmpty>Nothing is waiting.</PanelEmpty>
          ) : null}
        </ul>
      </PanelSection>
      <PanelSection title="Agents">
        <ul className="grid gap-2">
          {agents.map((agent) => (
            <PanelRow
              key={agent.id}
              icon={<Bot />}
              title={agent.name}
              detail={
                <>
                  {agent.owner ? `Owner: ${agent.owner}` : "No owner"} ·{" "}
                  <span className="font-mono">
                    {agent.allowedTools.join(", ") || "No tools"}
                  </span>
                </>
              }
            >
              <PanelBadge>{agent.suspended ? "Suspended" : "Active"}</PanelBadge>
              {onSuspend ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`${agent.suspended ? "Resume" : "Suspend"} ${agent.name}`}
                  onClick={() => void onSuspend(agent.id, !agent.suspended)}
                >
                  {agent.suspended ? "Resume" : "Suspend"}
                </Button>
              ) : null}
            </PanelRow>
          ))}
          {agents.length === 0 ? <PanelEmpty>No agents yet.</PanelEmpty> : null}
        </ul>
      </PanelSection>
    </PanelFrame>
  )
}
