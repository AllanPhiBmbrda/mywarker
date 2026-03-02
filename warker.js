export default {
  async fetch(request, env, ctx) {
    try {
      const response = await fetch(request);
      
      // If the tunnel is down, Cloudflare often returns a 502 or 503 
      // which triggers the 1033/1032 error pages.
      if (response.status >= 500) {
        return Response.redirect("https://shoppmy.zhoppawise.win", 302);
      }
      
      return response;
    } catch (e) {
      // If the fetch fails entirely, redirect to a backup
      return Response.redirect("https://shopaffiliate.zhoppawise", 302);
    }
  }
}
