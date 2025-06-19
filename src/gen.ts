export const commonErrors = [
    {
        type: 'Fetch Errors',
        searchParams: [
            'failed to fetch',
            'fetch failed',
            'getaddrinfo',
            'network unreachable',
            'host unreachable',
            'connection aborted',
            'connection reset',
            'connection closed',
            'connection lost',
            'connection dropped',
            'connection broken',
            'connection terminated',
            'connection interrupted',
            'connection failed',
            'connection error',
            'connection issue',
            'connection problem',
            'connection unavailable',
            'connection not established',
            'connection not found',
            'connection refused by server',
            'connection denied',
            'connection timeout',
            'connection reset by peer'
        ],
        reply: "There seems to be a problem contacting the server. Please check your internet connection and try again."
    },
    {
        type: 'Timeout Errors',
        searchParams: [
            'timeout',
            'timed out',
            'ETIMEDOUT',
            'request timeout',
            'operation timed out',
            'connection timeout',
            'network timeout',
            'timeout error',
            'timeout occurred',
            'timeout exception',
            'timeout reached',
            'timeout waiting',
            'timeout exceeded',
            'timeout while waiting',
            'timeout during operation',
            'timeout during request',
            'timeout during connection',
            'timeout during processing',
            'timeout during execution',
            'timeout during transfer',
            'timeout during communication',
            'timeout during transaction',
            'timeout during handshake'
        ],
        reply: "The request has timed out. Please try again later."
    },
    {
        type: 'Connection Errors',
        searchParams: [
            'connection refused',
            'ECONNREFUSED',
            'connection aborted',
            'connection closed',
            'connection reset',
            'connection shutdown',
            'connection terminated unexpectedly',
            'connection forcibly closed',
            'connection forcibly terminated',
            'connection forcibly reset',
            'connection forcibly aborted',
            'connection forcibly shutdown',
            'connection forcibly interrupted',
            'connection forcibly denied',
            'connection forcibly refused',
            'connection forcibly closed by remote host',
            'connection forcibly reset by remote host',
            'connection forcibly aborted by remote host',
            'connection forcibly shutdown by remote host',
            'connection forcibly interrupted by remote host',
            'connection forcibly denied by remote host',
            'connection forcibly refused by remote host'
        ],
        reply: "Unable to connect to the server. Please ensure the server is running and reachable."
    },
    {
        type: 'DNS Errors',
        searchParams: [
            'ENOTFOUND',
            'DNS lookup failed',
            'host not found',
            'domain not found',
            'unable to resolve host',
            'unable to resolve domain',
            'DNS server not responding',
            'DNS query failed',
            'DNS resolution error',
            'DNS server failure',
            'DNS timeout',
            'DNS name not resolved',
            'DNS address not found',
            'DNS error',
            'NXDOMAIN',
            'SERVFAIL',
            'REFUSED',
            'DNS configuration error',
            'DNS misconfiguration',
            'DNS service unavailable',
            'DNS server unreachable',
            'DNS server timeout'
        ],
        reply: "DNS lookup failed. Please check your network settings."
    },
    {
        type: 'SSL Errors',
        searchParams: [
            'SSL certificate',
            'certificate error',
            'self-signed certificate',
            'SSL handshake failed',
            'SSL connection error',
            'SSL protocol error',
            'SSL verification failed',
            'SSL chain incomplete',
            'SSL expired certificate',
            'SSL revoked certificate',
            'SSL weak encryption',
            'SSL cipher mismatch',
            'SSL version mismatch',
            'SSL renegotiation error',
            'SSL alert received',
            'SSL unknown CA',
            'SSL bad certificate',
            'SSL no shared cipher',
            'SSL record too long',
            'SSL zero return',
            'SSL unexpected message',
            'SSL decompression failure',
            'SSL bad record MAC'
        ],
        reply: "SSL certificate error. Please check your SSL settings."
    },
    {
        type: 'Authentication Errors',
        searchParams: [
            'unauthorized',
            'authentication failed',
            'invalid credentials',
            'invalid login credentials',
            'access denied',
            'login failed',
            'user not authenticated',
            'session expired',
            'token expired',
            'invalid token',
            'token not provided',
            'user not found',
            'account locked',
            'account disabled',
            'invalid username or password',
            'password incorrect',
            'user suspended',
            'authentication required',
            'login required',
            'session invalid',
            'token invalid',
            'user not authorized',
            'auth error',
            'auth failed'
        ],
        reply: "Authentication failed. Please check your credentials and try again."
    },
    {
        type: 'Permission Errors',
        searchParams: [
            'permission denied',
            'EACCES',
            'access forbidden',
            'insufficient permissions',
            'operation not permitted',
            'privilege not held',
            'access violation',
            'no permission',
            'unauthorized access',
            'restricted access',
            'access not allowed',
            'permission not granted',
            'access control error',
            'security restriction',
            'access blocked',
            'access refused',
            'access restricted',
            'access limitation',
            'access prohibition',
            'access constraint',
            'access disallowed',
            'access rejection'
        ],
        reply: "Permission denied. Please check your access rights."
    },
    {
        type: 'Resource Errors',
        searchParams: [
            'resource not found',
            '404',
            'not found',
            'file not found',
            'page not found',
            'endpoint not found',
            'URL not found',
            'document not found',
            'item not found',
            'object not found',
            'entry not found',
            'directory not found',
            'service not found',
            'resource unavailable',
            'resource missing',
            'resource absent',
            'resource gone',
            'resource lost',
            'resource deleted',
            'resource removed',
            'resource vanished',
            'resource inaccessible',
            'resource unreachable'
        ],
        reply: "The requested resource could not be found. Please check the URL and try again."
    },
    {
        type: 'Server Errors',
        searchParams: [
            'internal server error',
            '500',
            'server error',
            'server malfunction',
            'server failure',
            'server crash',
            'server overload',
            'server unavailable',
            'server down',
            'server unresponsive',
            'server timeout',
            'server busy',
            'server exception',
            'server fault',
            'server glitch',
            'server issue',
            'server problem',
            'server disruption',
            'server breakdown',
            'server instability',
            'server hiccup',
            'server misconfiguration',
            'server bottleneck'
        ],
        reply: "The server encountered an error. Please try again later."
    },
    {
        type: 'Rate Limit Errors',
        searchParams: [
            'rate limit exceeded',
            'too many requests',
            '429',
            'request limit reached',
            'request quota exceeded',
            'request threshold surpassed',
            'request cap hit',
            'request ceiling breached',
            'request boundary crossed',
            'request boundary exceeded',
            'request boundary breached',
            'request boundary surpassed',
            'request boundary hit',
            'request boundary reached',
            'request boundary violated',
            'request boundary overstepped',
            'request boundary overrun',
            'request boundary overflowed',
            'request boundary overreached',
            'request boundary overextended',
            'request boundary overpassed',
            'request boundary overleaped',
            'request boundary overjumped'
        ],
        reply: "Rate limit exceeded. Please wait before making more requests."
    },
    {
        type: 'Parsing Errors',
        searchParams: [
            'unexpected token',
            'bad request',
            'syntax error',
            'parsing error',
            'invalid json',
            'malformed response',
            'json parse error',
            'xml parse error',
            'invalid xml',
            'corrupt data',
            'data format error',
            'invalid format',
            'unrecognized format',
            'formatting issue',
            'formatting error',
            'invalid syntax',
            'syntax issue',
            'syntax mistake',
            'parsing exception',
            'parsing failure',
            'parsing issue',
            'parsing mistake',
            'parsing glitch',
            'parsing anomaly',
            'parsing fault'
        ],
        reply: "There was an error parsing the response. Please check the response format."
    }
]

export function generateHumanMessage(errString: string): string {
    let msg = errString
    if (typeof errString !== "string") {
        throw new Error("Please provide an error message as a string")
    }
    for (const currentError of commonErrors) {
        for (const param of currentError.searchParams) {
            if (errString.toLowerCase().includes(param)) {
                msg = currentError.reply
                break
            }
        }
        if (msg === currentError.reply) {
            break
        }

    }

    return msg
}