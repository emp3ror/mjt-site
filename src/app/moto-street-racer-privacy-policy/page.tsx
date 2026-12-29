/**
 * Privacy policy for the Moto Street Racer Android game. This URL is meant for
 * the Google Play listing, so keep it stable, and keep the text in step with
 * the policy bundled in the game (`assets/legal/privacy.txt`).
 */

import type { Metadata } from "next";

import { LongformEntry } from "@/components/longform-entry";
import { MdxContainer, mdxComponents } from "@/components/mdx/mdx";
import { formatDate } from "@/lib/format";

const { h2: H2, p: P, a: A } = mdxComponents;

const UPDATED = "2026-12-29";
const CONTACT_EMAIL = "mail@nepalart.space";

export const metadata: Metadata = {
  title: "Moto Street Racer Privacy Policy",
  description: "How the Moto Street Racer Android game handles your data.",
};

export default function MotoStreetRacerPrivacyPage() {
  return (
    <LongformEntry
      className="longform-note"
      backHref="/"
      backLabel="Back to home"
      eyebrow="Privacy policy"
      title="Moto Street Racer privacy policy"
      description="No accounts, no ads and no analytics. Your saves stay on your device."
      meta={[
        { label: "Developer", value: "MJT Studio" },
        { label: "Updated", value: formatDate(UPDATED, "long") },
      ]}
    >
      <MdxContainer>
        <H2>Offline play and saved data</H2>
        <P>
          Solo play works offline. Settings, number plate, garage, progress and the address of the
          last local race you joined are saved on your device. Clearing app storage or uninstalling
          the game removes them. Tilt steering reads motion sensors during play. We do not run a
          game account service, analytics or advertising.
        </P>

        <H2>Local multiplayer</H2>
        <P>
          Local multiplayer uses network addresses, discovery broadcasts and race codes to connect
          phones directly. Other participants can see your plate text and race activity, so use a
          fictional plate. Nearby devices may see an advertised lobby.
        </P>
        <P>
          Race traffic has no game-level encryption. Play on a trusted network and share codes only
          with intended players. Leaving a race ends live sharing but cannot erase information other
          players have copied.
        </P>

        <H2>Camera</H2>
        <P>
          Scanning a race QR code uses the camera. Frames are decoded on the device and are not
          saved or uploaded by the game.
        </P>

        <H2>Nearby devices and location permission</H2>
        <P>
          Nearby play uses Wi-Fi Direct. Android 13 and later ask for the Nearby devices permission.
          Older versions may require location permission for Wi-Fi discovery. The game does not use
          this to track your physical location.
        </P>
        <P>
          You can decline or revoke permissions in Android settings and still race solo.
        </P>

        <H2>Contact and deletion</H2>
        <P>
          MJT Studio does not receive your saves, camera frames or local sessions through a backend.
          For privacy questions or help deleting your data, email{" "}
          <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>.
        </P>
      </MdxContainer>
    </LongformEntry>
  );
}
