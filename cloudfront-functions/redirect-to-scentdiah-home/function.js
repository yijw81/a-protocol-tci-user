/**
 * CloudFront Function (viewer-request) for tci.scentdiah.com.
 *
 * Deployed as `redirect-tci-to-scentdiah-home` under the scentdiah AWS
 * account, attached to distribution E17R8VA5SRFKJU. tci.scentdiah.com
 * originally ran on its own CloudFront distribution (E2OIFEATC4G98Z) in a
 * separate AWS account (profile `miilk`) — that distribution and this
 * function's original copy there have both been deleted; DNS now points
 * here instead.
 *
 * a-protocol-tci-user is being retired in favor of scentdiah-home's own
 * /apply-tci flow, which already auto-selects the institution from an
 * `institutionId` query param (see ApplyTci/Step0.vue in a-protocol-scentdiah).
 * This redirects every request here — query string included — to
 * https://scentdiah.com/apply-tci, so old shared links like
 * https://tci.scentdiah.com/apply-tci?institutionId=36 keep working.
 *
 * Mirrors the same redirect on center.scentdiah.com
 * (a-protocol-center-user/cloudfront-functions/redirect-to-scentdiah-home,
 * also on the scentdiah account, distribution E3JNLGQSVRWT6D).
 *
 * Runtime: cloudfront-js-2.0. No network/env access — CloudFront Functions
 * can only inspect/transform the request and return a response.
 */
function handler(event) {
  var qs = event.request.querystring
  var parts = []

  for (var key in qs) {
    var param = qs[key]
    if (param.multiValue) {
      for (var i = 0; i < param.multiValue.length; i++) {
        parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(param.multiValue[i].value))
      }
    } else if (param.value !== undefined) {
      parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(param.value))
    }
  }

  var location = 'https://scentdiah.com/apply-tci' + (parts.length ? '?' + parts.join('&') : '')

  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: {
      location: { value: location },
      'cache-control': { value: 'no-cache' }
    }
  }
}
