const asyncWrapperMiddleWare = (fn) => {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      //   console.log('🌐🌐🐳🐳ERROR-ASYNC:', typeof error);
      //   console.log(JSON.stringify(error, null, 2));
      next(error);
    }
  };
};

module.exports = asyncWrapperMiddleWare;
