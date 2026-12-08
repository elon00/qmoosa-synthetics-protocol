/**
 * ==============================================================================
 * QMOOSA PRODUCTION DAPP CLIENT BASELINE
 * Multi-Provider RPC Fallback, EIP-6963 Discovery, Pre-Flight Simulation & Cache
 * ==============================================================================
 */
export interface RpcEndpointConfig {
    url: string;
    weight?: number;
    timeoutMs?: number;
}
export interface DappClientConfig {
    expectedChainId: number;
    rpcUrls: string[];
    maxRetries?: number;
    initialDelayMs?: number;
    backoffFactor?: number;
    maxJitterMs?: number;
    cacheTtlMs?: number;
}
export interface SimulationResult {
    success: boolean;
    returnData?: string;
    revertReason?: string;
    gasEstimated?: bigint;
}
export interface EIP6963ProviderDetail {
    info: {
        uuid: string;
        name: string;
        icon: string;
        rdns: string;
    };
    provider: any;
}
/**
 * Universal Cache for Blockchain State keyed by (chainId, blockNumber, address)
 */
export declare class DappStateCache {
    private cache;
    private ttlMs;
    constructor(ttlMs?: number);
    private makeKey;
    get<T>(chainId: number, blockNumber: bigint | number, address: string, method: string, params: any): T | null;
    set<T>(chainId: number, blockNumber: bigint | number, address: string, method: string, params: any, value: T): void;
    clear(): void;
}
/**
 * Production-Grade Fault-Tolerant dApp Client
 */
export declare class DappClient {
    private config;
    private activeRpcIndex;
    private stateCache;
    private discoveredWallets;
    constructor(config: DappClientConfig);
    /**
     * Listen for EIP-6963 wallet announcements
     */
    private initEIP6963WalletDiscovery;
    getDiscoveredWallets(): EIP6963ProviderDetail[];
    /**
     * Exponential backoff with random jitter
     */
    private waitWithBackoff;
    /**
     * Failover to next RPC provider in the multi-provider fallback list
     */
    private rotateRpcEndpoint;
    /**
     * Raw JSON-RPC call with multi-provider failover, timeout, and jittered retries
     */
    rpcCall<T = any>(method: string, params?: any[]): Promise<T>;
    /**
     * Strict Chain-ID Invariant Validation
     */
    validateChainId(): Promise<boolean>;
    /**
     * Pre-flight eth_call Simulation with Custom Error Decoding
     */
    simulateTransaction(tx: {
        from: string;
        to: string;
        data?: string;
        value?: string;
    }): Promise<SimulationResult>;
    /**
     * Human-readable revert reason decoding (Panics, Error(string), Custom Errors)
     */
    decodeRevertReason(errorStr: string): string;
    /**
     * Poll for transaction receipt with exponential backoff
     */
    waitForTransactionReceipt(txHash: string, confirmations?: number, timeoutMs?: number): Promise<any>;
}
