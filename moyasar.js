export function getAuthHeader() {
  return 'Basic ' + Buffer.from(process.env.MOYASAR_SECRET_KEY + ':').toString('base64');
}