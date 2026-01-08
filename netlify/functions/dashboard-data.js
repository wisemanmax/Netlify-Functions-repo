exports.handler = async () => {
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      statusBanner: [{ title: "Collections Pulse", value: "Stable", status: "ok" }],
      overviewCards: [
        { title: "Resolution Rate", value: "92%", change: "+4.2%" },
      ],
      actionCards: [
        {
          title: "Delinquency Queue",
          tags: ["Priority"],
          meta: [{ icon: "fa-solid fa-clock", label: "2h SLA" }],
          footer: { text: "Review now", cta: "Open", href: "#" },
        },
      ],
    }),
  };
};
