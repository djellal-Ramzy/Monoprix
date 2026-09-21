function successResponse(data, message = null, meta = {}) {
  return {
    success: true,
    data,
    message,
    meta,
  };
}

function errorResponse(code, message, details = null) {
  return {
    success: false,
    data: null,
    message,
    error: {
      code,
      details,
    },
    meta: {},
  };
}

module.exports = {
  successResponse,
  errorResponse,
};
