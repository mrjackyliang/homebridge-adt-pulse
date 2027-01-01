# VISION.md

## Purpose

### Origin

<!-- What experience, unmet need, or recurring frustration led to this project? -->

### Problem Statement

ADT Pulse has no official API and no HomeKit integration, so homeowners cannot control their security system or view sensor status from the Apple Home app. The only programmatic surface is the ADT Pulse Web Portal (powered by Icontrol One, owned by ICN Acquisition LLC, an indirect subsidiary of Alarm.com), which is built for browsers, guarded by 2-factor authentication with device fingerprinting, and subject to unannounced changes. This plugin closes that gap: it emulates a real browser session against the portal so Homebridge can expose the security panel and sensors over the HAP protocol.

### Target Audience

- **ADT Pulse homeowners** - Customers subscribed in the United States (`portal`) or Canada (`portal-ca`) who want to arm and disarm their security system and view sensor status through the Home app.
- **Homebridge users** - People running Homebridge or the Homebridge Config UI who install plugins from npm and configure them through a UI. HOOBS users are supported on a best-effort basis via manual configuration.
- **Advanced users and troubleshooters** - Users comfortable running the bundled troubleshooting scripts to reproduce portal issues outside of a running Homebridge instance.

### Value Proposition

homebridge-adt-pulse is a verified Homebridge plugin that drives the ADT Pulse Web Portal like a real browser: it authenticates through the portal's 2-factor flow, keeps the session alive, and translates panel and sensor state into HomeKit accessories. A dedicated setup wizard retrieves the required device fingerprint so no external tools are needed, and explicit per-sensor configuration prevents portal irregularities from silently wiping accessories.

## Product Direction

### Principles

<!-- List the durable product beliefs and trade-offs that should guide future decisions. -->

### Scope

<!-- Define the capabilities and responsibilities that belong to this project. Describe durable boundaries rather than a release-specific checklist. -->

### Explicit Non-Goals

- **Z-Wave accessories** - Z-Wave devices connected to the ADT Pulse gateway are not supported and support is not planned, due to implementation complexity and platform instability.

## Product Design

### Core Capabilities

<!-- Describe the major user-facing capabilities and how they work together. -->

### User Experience

<!-- Describe the intended user journey, important interaction expectations, and the experience the project should create. -->

### Domain Model

<!-- Define the durable entities, relationships, states, or concepts that shape the product. Use a diagram or table when it improves clarity. -->

## Positioning

### Alternatives

<!-- Identify realistic alternatives, including doing nothing or using a manual workflow. State what each alternative does well. -->

### Differentiators

| This project                                                                                                                                                | Alternatives                                                                                          |
|-------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------|
| Controls the panel and reads sensors from the Home app via the HAP protocol                                                                                 | No official ADT Pulse API or HomeKit integration exists                                               |
| Setup wizard retrieves the 2FA device fingerprint for you                                                                                                   | External fingerprint-extraction tools operated by hand                                                |
| Explicitly declared sensors keep accessories stable through portal irregularities                                                                           | Automatic sensor detection, which can silently remove every sensor when the portal misreports devices |
| Emulates a real browser session, including fabricated Dynatrace instrumentation headers                                                                     | Naive scripted requests get flagged as automated clients                                              |
| Debug mode activates only when Homebridge debug mode is on                                                                                                  | A separate plugin debug flag that has to be paired with Homebridge logs by hand                       |
| Undocumented portal states are auto-reported (known sensitive fields redacted; parser-anomaly reports may include unfiltered portal HTML; no user tracking) | Waiting for users to notice breakage and file GitHub issues                                           |

## Risks and Future

### Risks

<!-- Record assumptions, technical constraints, adoption risks, or product risks that could materially affect success. -->

### Open Questions

<!-- Record unresolved product decisions. Remove an entry after its answer is incorporated into the appropriate canonical section. -->

### Roadmap

<!-- Describe the sequence of outcomes the project should pursue without hard-coding release numbers or dates. Remove an outcome once it ships and describe it in the canonical section that now owns it. -->

### Success Criteria

<!-- Describe the observable outcomes that would indicate the project is succeeding or failing. -->

## Marketing Copy

### Tagline

Homebridge security system platform for ADT Pulse.

### Elevator Pitch

homebridge-adt-pulse brings your ADT Pulse security system into the Apple Home app. It exposes the ADT Pulse gateway, the security panel (Arm Away, Arm Stay, Arm Night, and Disarm), an Alarm Ringing switch, and read-only sensors ranging from door/window contacts to carbon monoxide detectors. Because ADT Pulse offers no official API, the plugin emulates a real browser session against the ADT Pulse Web Portal, including its 2-factor authentication, and a built-in setup wizard walks you through login, verification, and device fingerprint retrieval. It is a verified Homebridge plugin serving customers in both the United States and Canada.

### Key Features

- **Full panel control** - Arm Away, Arm Stay, Arm Night, and Disarm from the Home app, including Arm Night mode that the ADT Pulse Web Portal and mobile app do not expose.
- **Sensor coverage** - Carbon monoxide, door/window, fire, flood, glass break, heat, motion, shock, and temperature sensors surface as read-only HomeKit accessories.
- **Guided setup wizard** - A custom config UI logs into the portal, handles SMS or email verification, registers a trusted device, retrieves the device fingerprint, and generates the plugin configuration.
- **Alarm Ringing switch** - A dedicated switch for silencing a ringing alarm while the system is in "Disarmed" mode, removable through advanced options.
- **Operational modes and speed control** - "Normal", "Paused", and "Reset" modes plus selectable synchronization speeds to accommodate older hardware and constrained networks.
- **Anomaly detection with privacy redaction** - Undocumented portal statuses are reported to the plugin author so support can be added, with known sensitive fields automatically redacted (parser-anomaly reports may include unfiltered portal HTML).
- **Troubleshooting scripts** - `hap-test-api` exercises the portal end to end with your own credentials; `hap-repl` opens an interactive playground over the API and auth helpers.

### Voice

<!-- Record words, phrases, claims, or tones that product and documentation copy should use or avoid. -->

## Glossary

| Term                  | Definition                                                                                                                                                                                                                                                     |
|-----------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| ADT Pulse             | The ADT home security service this plugin integrates with.                                                                                                                                                                                                     |
| Portal                | The ADT Pulse Web Portal (powered by Icontrol One), the plugin's only data source. The `subdomain` setting selects `portal` (US) or `portal-ca` (Canada).                                                                                                      |
| HAP                   | HomeKit Accessory Protocol, the protocol the Home app speaks. Homebridge exposes this plugin's accessories over it.                                                                                                                                            |
| Homebridge            | The Node.js server that hosts this plugin; supported versions are declared by the package `engines` field.                                                                                                                                                     |
| Platform              | The Homebridge plugin type this project registers: `ADTPulse`, implemented by the platform class in `packages/homebridge-adt-pulse/src/lib/platform.ts`.                                                                                                       |
| Gateway               | The ADT Pulse gateway device; exposed by default alongside the panel and switch.                                                                                                                                                                               |
| Security panel        | The alarm panel accessory; supports Arm Away, Arm Stay, Arm Night, and Disarm.                                                                                                                                                                                 |
| Alarm Ringing switch  | The `panelSwitch` accessory used to silence a ringing alarm while the system is in "Disarmed" mode.                                                                                                                                                            |
| Sensor                | A portal device declared explicitly in config via `name`, `adtName`, `adtZone`, and `adtType`. Zones 1 through 99 are supported.                                                                                                                               |
| Condensed sensor type | An `adtType` slug from the `platformConfig` schema: `co`, `doorWindow`, `fire`, `flood`, `glass`, `heat`, `motion`, `shock`, `temperature`.                                                                                                                    |
| Fingerprint           | The base64 device fingerprint the portal requires for 2-factor logins. Retrieved by the setup wizard; components can be fabricated by `src/lib/fake.ts`.                                                                                                       |
| MFA / Trusted device  | The portal's 2-factor flow: request an SMS or email one-time passcode, validate it, and register a trusted device (`src/lib/auth.ts`).                                                                                                                         |
| Sync check            | The periodic portal signal that reports whether device state changed. Dispatched on the platform's interval, scaled by the `speed` setting.                                                                                                                    |
| Keep-alive            | The periodic portal signal that keeps the logged-in session from expiring.                                                                                                                                                                                     |
| Orb                   | The portal summary page's status area. The plugin scrapes its security buttons (arm/disarm) and sensor rows (`getOrbSecurityButtons`, `textOrbSensorZone`).                                                                                                    |
| Do submit handler     | A portal JavaScript handler scraped from the summary page; carries the relative URLs, arm states, and `sat` token needed to issue arm/disarm commands.                                                                                                         |
| sat                   | A session token the portal embeds in request URLs and scraped handlers; portal commands must include it (`paramSat`, `objectKeySat` in `src/lib/regex.ts`).                                                                                                    |
| Force arm             | The plugin's automatic bypass of open or active sensors when arming, required because the HAP protocol cannot prompt the user (`forceArmHandler`).                                                                                                             |
| Detect report         | An anomaly payload sent to the plugin author when unknown devices or statuses are parsed (`src/lib/detect.ts`, `removePersonalIdentifiableInformation`); known sensitive fields are redacted, while parser-anomaly reports may include unfiltered portal HTML. |
| Operational mode      | The `mode` setting: `normal`, `paused` (devices non-responsive), or `reset` (removes plugin accessories after an approximately 40-second warning window).                                                                                                      |

## Additional Vision Notes

<!--
Place genuinely project-specific vision material here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one
fits, and do not use this section as a duplicate backlog or implementation log.
-->
