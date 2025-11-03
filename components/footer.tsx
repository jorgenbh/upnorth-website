export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold tracking-tight">upnorth ventures</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building the future through strategic investments in transformative companies.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-tight">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>hello@upnorth.vc</p>
              <p>Oslo, Norway</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-tight">Follow Us</h4>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} upnorth ventures. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
