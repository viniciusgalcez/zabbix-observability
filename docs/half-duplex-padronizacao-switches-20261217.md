# Alertas half-duplex — padronização em todos os switches (17/12/2026)

## Contexto

O padrão aplicado no **BGP-TEC-SW01** (14/12) e concluído no **BGP-TEC-SW03** (17/12)
foi replicado nos demais switches Cisco com template *Cisco IOS by SNMP* (templateid 10218).

O alerta "In half-duplex mode" (prototype `EtherLike-MIB Discovery`,
item `net.if.duplex[dot3StatsDuplexStatus.*]`, valor 2 = half-duplex) gerava
ruído recorrente em portas de acesso (thin clients T710/T810/T910, APs, UPS).

## Padrão aplicado (mesmo do BGP-TEC-SW01)

1. Regra LLD **EtherLike-MIB Discovery** desabilitada no host (`discover: 0`)
   — já estava desabilitada em todos os hosts do escopo antes desta execução.
2. **Triggers existentes** "In half-duplex mode" (flags=4, criadas por LLD)
   desabilitadas via `trigger.update {status: 1}`.
3. **Eventos abertos** fechados via `event.acknowledge {action: 1}` com a mensagem
   "Fechado: alerta half-duplex descontinuado (padrao BGP-TEC-SW01)".
4. Trigger prototype mantido habilitado (sem efeito com a regra LLD desabilitada).

## Execução (17/12/2026 ~16:10 UTC)

| Switch          | IP            | Triggers desabilitadas | Eventos fechados |
|-----------------|---------------|------------------------|------------------|
| BGP-TEC-SW01    | 172.18.23.24  | 30 (+1 teste)          | 36               |
| BGP-TEC-SW04    | 172.18.23.27  | 15                     | 136              |
| BGP-CPD-SW01    | 172.18.23.20  | 0 (já desabilitadas)   | 0                |
| SCL-ALM-SW01    | 172.16.23.40  | 16                     | 0                |
| SCL-TEC1-SW02   | 172.16.23.16  | 1                      | 0                |
| BGP-TEC-SW03    | 172.18.23.26  | 35 (feito às 14:27)    | —                |

Falhas: **0**.

## Validação

- 0 triggers half-duplex em estado de problema nos 6 switches.
- 0 problemas "half-duplex" ativos na plataforma (`problem.get`).

## Backups

- `backups/backup_halfduplex_before_<HOST>_20261217_161024.json` — estado anterior
  (regra LLD, prototype, triggers, eventos) por host.
- `backups/apply_halfduplex_all_switches_*.json` — resultado da aplicação.
- `backups/backup_bgp_tec_sw03_halfduplex_{close,disable}_20261217_14*.json` — SW03.
- `backups/backup_bgp_tec_sw01_halfduplex_before_information_20261214_140701.json` — SW01.

## Observações

- As portas físicas continuam operando como estavam; o monitoramento de duplex
  ficou descontinuado por decisão operacional (padrão SW01). Para retomar,
  reabilitar a regra LLD `net.if.duplex.discovery` no host e as triggers desejadas
  (backups contêm os `triggerid`).
