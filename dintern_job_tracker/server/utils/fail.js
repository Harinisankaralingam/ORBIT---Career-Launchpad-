export default (status, message) => { throw Object.assign(new Error(message), { status }); };
