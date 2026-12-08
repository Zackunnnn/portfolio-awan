import test from "node:test";
import assert from "node:assert/strict";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  stripUnsafeText,
  validateAndSanitizeContact,
} from "../sanitize.ts";
import { profileData } from "../../data/profile.ts";
import { projectsData, prototypesData } from "../../data/projects.ts";
import { experienceData } from "../../data/experience.ts";
import { servicesData } from "../../data/services.ts";
import { skillsData } from "../../data/skills.ts";
import { valuesData } from "../../data/values.ts";

test("stripUnsafeText removes HTML tags and control characters", () => {
  const dirty = '<script>alert("xss")</script>Halo\u0000 Dunia<b>!</b>';
  assert.equal(stripUnsafeText(dirty), 'alert("xss")Halo Dunia!');
});

test("validateAndSanitizeContact blocks honeypot spam", () => {
  const res = validateAndSanitizeContact({
    name: "Bot",
    organization: "Spam Corp",
    topic: "landing-page",
    message: "Buy cheap links now please",
    websiteHoneypot: "https://spam.example",
  });
  assert.equal(res.ok, false);
  assert.equal(res.errorKey, "spam");
});

test("validateAndSanitizeContact accepts valid sanitized input", () => {
  const res = validateAndSanitizeContact({
    name: "  Ustadz Ahmad  ",
    organization: "Madrasah Al-Falah",
    topic: "landing-page",
    message: "Assalamualaikum, kami butuh landing page pendaftaran kelas anak.",
    websiteHoneypot: "",
  });
  assert.equal(res.ok, true);
  assert.equal(res.sanitized?.name, "Ustadz Ahmad");
});

test("buildWhatsAppUrl and buildMailtoUrl encode sanitized inquiry properly", () => {
  const sanitized = {
    name: "Ustadz Ahmad",
    organization: "Madrasah Al-Falah",
    topic: "Landing Page + WhatsApp Booking",
    message: "Butuh landing page & jadwal kelas.",
  };
  const wa = buildWhatsAppUrl(profileData.whatsappUrl, sanitized);
  assert.ok(wa.startsWith("https://wa.me/6281398908980?text="));
  assert.ok(wa.includes(encodeURIComponent("Ustadz Ahmad")));

  const mail = buildMailtoUrl(profileData.emailUrl, sanitized);
  assert.ok(mail.startsWith("mailto:jackone17279@gmail.com?subject="));
  assert.ok(mail.includes("&body="));
});

test("factual integrity: approved public contacts only and no Luvira GitHub repo", () => {
  const luvira = projectsData.find((p) => p.slug === "luvira");
  assert.ok(luvira, "Luvira project must exist");
  for (const link of luvira.links) {
    assert.ok(
      !link.href.toLowerCase().includes("github.com"),
      "Luvira GitHub repo must not be linked"
    );
  }
  assert.equal(
    profileData.linkedinUrl,
    "https://www.linkedin.com/in/ammrdzakwan/"
  );
  assert.equal(profileData.whatsappDisplay, "081398908980");
  assert.equal(profileData.whatsappUrl, "https://wa.me/6281398908980");
  assert.equal(profileData.email, "jackone17279@gmail.com");
  assert.equal(profileData.emailUrl, "mailto:jackone17279@gmail.com");

  // Scan every string across src/data/* so any other email or phone/WA fails
  const allDataStrings = JSON.stringify([
    profileData,
    projectsData,
    prototypesData,
    experienceData,
    servicesData,
    skillsData,
    valuesData,
  ]);
  const emails = allDataStrings.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? [];
  for (const foundEmail of emails) {
    assert.equal(
      foundEmail.toLowerCase(),
      "jackone17279@gmail.com",
      `Unauthorized email found: ${foundEmail}`
    );
  }
  const phones = allDataStrings.match(/(?:\+?628|08)\d{7,}/g) ?? [];
  for (const foundPhone of phones) {
    assert.ok(
      foundPhone === "081398908980" || foundPhone === "6281398908980",
      `Unauthorized phone/WhatsApp found: ${foundPhone}`
    );
  }
});

test("factual integrity: ESQ voice mock & thesis no accuracy claim", () => {
  const esq = projectsData.find((p) => p.slug === "esq-talentdna-voice");
  assert.ok(esq);
  assert.match(esq.honestStatus.id.toLowerCase(), /mock/);

  const thesis = projectsData.find((p) => p.slug === "tb-xray-thesis");
  assert.ok(thesis);
  assert.doesNotMatch(thesis.honestStatus.en, /\d+%/);
});
