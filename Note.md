@utils/catchErrors.ts is not use anymore in Express 5:
> Express 5 built this functionality directly into the framework:
 - It automatically detects async route handlers (functions returning Promises).
 - It internally does Promise.resolve(fn(req,res,next)).catch(next) for you.

Express 5:
app.get("/health", async (req, res) => {
  throw new Error("Test error handler");
});

Express 4:
app.get("/health", (req, res, next) =>
  Promise.resolve((async () => {
    throw new Error("Test error handler");
  })()).catch(next)
);
