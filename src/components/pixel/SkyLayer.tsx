"use client";

export default function SkyLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cloud-50 via-cloud-100 to-cloud-200" />
    </div>
  );
}
