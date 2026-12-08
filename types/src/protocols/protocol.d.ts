/** @interface */
export interface IProtocol {
    /**
     * The protocol's type.
     *
     * @type {ProtocolType}
     */
    get protocolType(): ProtocolType;
}
export type ProtocolType = "swap" | "bridge" | "lending" | "fiat" | "swidge" | "sda";
