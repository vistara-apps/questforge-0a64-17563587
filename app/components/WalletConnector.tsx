"use client";

import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import { Wallet as WalletIcon } from "lucide-react";

interface WalletConnectorProps {
  variant: 'connected' | 'disconnected';
}

export function WalletConnector({ variant }: WalletConnectorProps) {
  return (
    <Wallet className="z-10">
      <ConnectWallet className="btn-accent flex items-center gap-sm">
        <WalletIcon className="w-4 h-4" />
        <Name className="text-inherit" fallback="Connect Wallet" />
      </ConnectWallet>
      <WalletDropdown className="bg-surface border border-border rounded-lg shadow-card p-0 overflow-hidden">
        <Identity className="px-md pt-md pb-sm" hasCopyAddressOnClick>
          <div className="flex items-center gap-sm mb-sm">
            <Avatar className="w-10 h-10 rounded-full border-2 border-accent" />
            <div>
              <Name className="font-semibold text-text" />
              <Address className="text-xs text-muted" />
            </div>
          </div>
          <div className="bg-surface-hover rounded-md p-sm mt-sm">
            <div className="text-xs text-muted mb-xs">Balance</div>
            <EthBalance className="font-medium" />
          </div>
        </Identity>
        <WalletDropdownDisconnect className="w-full mt-md px-md pb-md">
          <button className="btn-outline w-full text-sm">Disconnect</button>
        </WalletDropdownDisconnect>
      </WalletDropdown>
    </Wallet>
  );
}
