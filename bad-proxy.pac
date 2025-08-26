function FindProxyForURL(url, host) {
    if (dnsDomainIs(host, "clients3.google.com"))
        return "PROXY 192.0.2.1:9999";  // non-routable test address
    return "DIRECT";
}
