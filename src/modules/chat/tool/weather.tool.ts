export function getWeatherDetails(city = "Karachi") {
  const c = city.toLowerCase();

  if (c === "karachi") return "100°F";
  if (c === "islamabad") return "80°F";
  if (c === "lahore") return "90°F";
  if (c === "rawalpindi") return "85°F";

  return "unknown";
}
