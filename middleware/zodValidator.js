export function zValidate({ body, params, query }) {
  return (req, res, next) => {
    try {
      if (body)  req.body  = body.parse(req.body);
      if (params) req.params = params.parse(req.params);
      if (query) req.query = query.parse(req.query);
      next();
    } catch (err) {
      if (err?.issues) {
        return res.status(400).json({
          error: "ValidationError",
          errors: err.issues.map(i => ({ path: i.path.join("."), message: i.message }))
        });
      }
      next(err);
    }
  };
}
