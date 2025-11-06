function copyIP() {
  const ip = "play.yourserver.net";
  navigator.clipboard.writeText(ip);
  alert("Server IP copied: " + ip);
}
