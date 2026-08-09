export default {
  async fetch(request) {
    // This is just a fallback. 
    // Your static assets in the "out" folder will be served automatically.
    return new Response("Static site is running!", { status: 200 });
  },
};