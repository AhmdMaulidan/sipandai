const allowed = ["bati-bati", "srengseng", "tamalate", "kertajaya"];

function toPathName(name: string) {
  const path = name
    .toLowerCase()
    .split(",")[0]
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");

  return allowed.includes(path) ? path : "not-found";
}

export { toPathName, allowed };
