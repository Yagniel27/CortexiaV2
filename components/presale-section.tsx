'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Lock } from 'lucide-react'

const PRESALE_ADDRESS = '0xb79f258db56710635434ddc1decf390521e3a723'
const BNB_PRICE_USD = 500 // Simulated BNB price

interface Phase {
  id: number
  name: string
  percentage: number
  pricePerToken: number
  tokensPerDollar: number
  minUSD: number
  maxUSD: number
  hardcap: number
  isActive: boolean
}

const phases: Phase[] = [
  {
    id: 1,
    name: 'Fase 1',
    percentage: 5,
    pricePerToken: 0.02,
    tokensPerDollar: 50,
    minUSD: 0.000000001,
    maxUSD: 5000,
    hardcap: 1000000,
    isActive: true,
  },
  {
    id: 2,
    name: 'Fase 2',
    percentage: 10,
    pricePerToken: 0.05,
    tokensPerDollar: 20,
    minUSD: 50,
    maxUSD: 10000,
    hardcap: 2500000,
    isActive: false,
  },
  {
    id: 3,
    name: 'Fase 3',
    percentage: 15,
    pricePerToken: 0.06,
    tokensPerDollar: 16.67,
    minUSD: 50,
    maxUSD: 15000,
    hardcap: 4500000,
    isActive: false,
  },
]

export function PresaleSection() {
  const [walletAddress, setWalletAddress] = useState<string>('')
  const [bnbBalance, setBnbBalance] = useState<number>(0)
  const [usdAmount, setUsdAmount] = useState<string>('')
  const [isConnecting, setIsConnecting] = useState(false)
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle')
  const [txHash, setTxHash] = useState<string>('')
  const [progress] = useState(37) // Simulated progress

  const activePhase = phases.find((p) => p.isActive)!
  const bnbAmount = parseFloat(usdAmount) / BNB_PRICE_USD || 0
  const tokensAmount = parseFloat(usdAmount) * activePhase.tokensPerDollar || 0

  useEffect(() => {
    if (walletAddress) {
      getBNBBalance(walletAddress)
    }
  }, [walletAddress])

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('Por favor, instala MetaMask para participar en la preventa!')
      return
    }

    setIsConnecting(true)
    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      })
      setWalletAddress(accounts[0])
    } catch (error) {
      console.error('Error connecting wallet:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  const getBNBBalance = async (address: string) => {
    try {
      const balance = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [address, 'latest'],
      })
      const balanceInBNB = parseInt(balance) / 1e18
      setBnbBalance(balanceInBNB)
    } catch (error) {
      console.error('Error getting balance:', error)
    }
  }

  const buyTokens = async () => {
    if (!walletAddress) {
      alert('Por favor, conecta tu wallet primero')
      return
    }

    const usdValue = parseFloat(usdAmount)
    if (usdValue < activePhase.minUSD || usdValue > activePhase.maxUSD) {
      alert(`El monto debe estar entre $${activePhase.minUSD} y $${activePhase.maxUSD}`)
      return
    }

    setTxStatus('pending')
    try {
      const valueInWei = BigInt(Math.floor(bnbAmount * 1e18))
      const tx = {
        to: PRESALE_ADDRESS,
        from: walletAddress,
        value: '0x' + valueInWei.toString(16),
      }

      const txHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [tx],
      })

      setTxHash(txHash)
      setTxStatus('success')
      setTimeout(() => {
        setTxStatus('idle')
        setUsdAmount('')
        getBNBBalance(walletAddress)
      }, 5000)
    } catch (error: any) {
      console.error('Transaction error:', error)
      setTxStatus('error')
      setTimeout(() => setTxStatus('idle'), 3000)
    }
  }

  return (
    <section id="presale" className="relative py-20 px-4 bg-gradient-to-b from-transparent via-[#0066FF]/5 to-transparent">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-balance">
          Preventa $CORTEX
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 text-balance">
          3 Fases Exclusivas — Participa Ahora
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {phases.map((phase, index) => (
            <div
              key={phase.id}
              className={`relative rounded-3xl p-8 border-2 transition-all duration-300 ${
                phase.isActive
                  ? 'bg-gradient-to-br from-[#0066FF]/20 to-[#00D4FF]/10 border-[#00D4FF] shadow-[0_0_40px_rgba(0,212,255,0.3)]'
                  : 'bg-[#0A0A0A]/50 border-[#333] grayscale opacity-60'
              }`}
            >
              {!phase.isActive && (
                <div className="absolute top-4 right-4">
                  <Lock className="w-6 h-6 text-gray-500" />
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm text-gray-400 mb-1">
                  {phase.name} — {phase.percentage}% del supply
                </p>
                <p className="text-4xl font-bold text-[#00D4FF]">
                  ${phase.pricePerToken}
                </p>
                <p className="text-sm text-gray-400 mt-1">por token</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tokens por dólar:</span>
                  <span className="font-bold">{phase.tokensPerDollar}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Rango:</span>
                  <span className="font-mono">
                    ${phase.minUSD} - ${phase.maxUSD.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Hardcap:</span>
                  <span className="font-bold">
                    ${phase.hardcap.toLocaleString()}
                  </span>
                </div>
              </div>

              {phase.isActive && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progreso</span>
                    <span className="font-bold">{progress}%</span>
                  </div>
                  <div className="w-full bg-[#0A0A0A] rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0066FF] to-[#00D4FF] rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Purchase Card */}
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-[#0066FF]/20 to-[#00D4FF]/10 border-2 border-[#00D4FF] rounded-3xl p-8 shadow-[0_0_50px_rgba(0,212,255,0.3)]">
          <h3 className="text-2xl font-bold mb-6 text-center">
            Comprar $CORTEX
          </h3>

          <div className="mb-6 p-4 bg-[#0A0A0A]/50 rounded-xl border border-[#00D4FF]/30">
            <p className="text-sm text-gray-400 mb-2">Pagos aceptados en:</p>
            <p className="text-2xl font-bold text-[#00D4FF]">BNB</p>
          </div>

          {!walletAddress ? (
            <Button
              onClick={connectWallet}
              disabled={isConnecting}
              size="lg"
              className="w-full bg-gradient-to-r from-[#0066FF] to-[#00D4FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300 text-lg py-6"
            >
              {isConnecting ? 'Conectando...' : 'Conectar Wallet'}
            </Button>
          ) : (
            <div className="space-y-6">
              <div className="p-4 bg-[#0A0A0A]/50 rounded-xl border border-[#00D4FF]/30 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Wallet conectada:</span>
                  <span className="font-mono text-[#00D4FF]">
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Saldo BNB:</span>
                  <span className="font-bold">
                    {bnbBalance.toFixed(4)} BNB
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Valor USD:</span>
                  <span className="font-bold text-[#00D4FF]">
                    ${(bnbBalance * BNB_PRICE_USD).toFixed(2)}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-400">
                  Cantidad en USD
                </label>
                <Input
                  type="number"
                  placeholder={`Mín: $${activePhase.minUSD} | Máx: $${activePhase.maxUSD}`}
                  value={usdAmount}
                  onChange={(e) => setUsdAmount(e.target.value)}
                  className="bg-[#0A0A0A] border-[#00D4FF]/50 text-white text-lg h-14"
                  min={activePhase.minUSD}
                  max={activePhase.maxUSD}
                />
              </div>

              {usdAmount && (
                <div className="p-4 bg-[#0A0A0A]/50 rounded-xl border border-[#00D4FF]/30 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Pagarás (BNB):</span>
                    <span className="font-bold text-[#00D4FF]">
                      {bnbAmount.toFixed(6)} BNB
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Recibirás:</span>
                    <span className="font-bold text-xl">
                      {tokensAmount.toLocaleString()} $CORTEX
                    </span>
                  </div>
                </div>
              )}

              <Button
                onClick={buyTokens}
                disabled={!usdAmount || txStatus === 'pending'}
                size="lg"
                className="w-full bg-gradient-to-r from-[#0066FF] to-[#00D4FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300 text-lg py-6"
              >
                {txStatus === 'pending'
                  ? 'Procesando...'
                  : 'Comprar Tokens'}
              </Button>

              {txStatus === 'success' && (
                <div className="p-4 bg-green-500/20 border border-green-500 rounded-xl">
                  <p className="text-green-400 font-bold mb-2">
                    ¡Transacción exitosa!
                  </p>
                  <a
                    href={`https://bscscan.com/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#00D4FF] hover:underline font-mono break-all"
                  >
                    Ver en BscScan: {txHash}
                  </a>
                </div>
              )}

              {txStatus === 'error' && (
                <div className="p-4 bg-red-500/20 border border-red-500 rounded-xl">
                  <p className="text-red-400 font-bold">
                    Error en la transacción. Intenta nuevamente.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
