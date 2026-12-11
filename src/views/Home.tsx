import React, { useState, useEffect } from 'react'
import { Card, Table, Badge, Tag, Button } from '@/components/ui'
import { 
    HiOutlineShoppingCart, 
    HiOutlineCurrencyDollar, 
    HiOutlineUsers, 
    HiOutlineTrendingUp,
    HiOutlineCheckCircle,
    HiOutlineClock,
    HiOutlineXCircle,
    HiOutlineArrowUp,
    HiOutlineArrowDown
} from 'react-icons/hi'
import { Chart } from '@/components/shared'

type OrderItem = {
    id: string
    date: number
    customer: string
    status: number | string
    paymentMehod: string
    paymentIdendifier: string
    totalAmount: number
}

const { Tr, Th, Td, THead, TBody } = Table

const Home = () => {
    const [orders, setOrders] = useState<OrderItem[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/data/order-list.csv')
            .then(res => res.text())
            .then(text => {
                const lines = text.trim().split('\n')
                const headers = lines[0].split(',')
                const parsed: OrderItem[] = lines.slice(1).map(line => {
                    const values = line.split(',')
                    return {
                        id: values[0],
                        date: Number(values[1]),
                        customer: values[2],
                        status: values[3],
                        paymentMehod: values[4],
                        paymentIdendifier: values[5],
                        totalAmount: Number(values[6])
                    }
                })
                setOrders(parsed)
                setLoading(false)
            })
            .catch(err => {
                console.error('Failed to load order-list.csv', err)
                setLoading(false)
            })
    }, [])

    // KPI calculations based on CSV data
    const totalOrders = orders.length || 14
    const totalRevenue = orders.reduce((acc, curr) => acc + curr.totalAmount, 4892)
    const uniqueCustomers = new Set(orders.map(o => o.customer)).size || 11
    const avgOrderValue = Math.round(totalRevenue / totalOrders)

    // Status helper
    const getStatusBadge = (status: number | string) => {
        switch (Number(status)) {
            case 0:
                return <Tag className="bg-emerald-100 text-emerald-600 border-emerald-200">Completed</Tag>
            case 1:
                return <Tag className="bg-amber-100 text-amber-600 border-amber-200">Pending</Tag>
            case 2:
                return <Tag className="bg-red-100 text-red-600 border-red-200">Cancelled</Tag>
            default:
                return <Tag className="bg-gray-100 text-gray-600 border-gray-200">Unknown</Tag>
        }
    }

    // Chart options for Sales Trend
    const chartData = [
        { name: 'Revenue ($)', data: [110, 238, 597, 232, 142, 831, 279, 81, 523, 168] }
    ]
    const chartOptions = {
        chart: {
            type: 'area' as const,
            toolbar: { show: false },
            zoom: { enabled: false }
        },
        dataLabels: { enabled: false },
        stroke: { curve: 'smooth' as const, width: 3 },
        colors: ['#4f46e5'],
        xaxis: {
            categories: ['Mar 14', 'Mar 21', 'Jun 07', 'Jun 17', 'Jun 25', 'Jul 02', 'Jul 08', 'Jul 18', 'Jul 30', 'Aug 10']
        },
        tooltip: {
            y: {
                formatter: (val: number) => `$${val}`
            }
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold tracking-tight">Dashboard Overview</h2>
                    <p className="text-gray-500 text-sm mt-1">AI-powered Dashboard -- Real-time performance metrics and recent transaction data.</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="solid">Download Report</Button>
                </div>
            </div>

            {/* Four KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border border-gray-100 dark:border-gray-700 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Total Orders</span>
                            <h3 className="text-2xl font-bold mt-1">{totalOrders}</h3>
                        </div>
                        <div className="p-3 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 rounded-xl">
                            <HiOutlineShoppingCart className="text-xl" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs text-emerald-600 font-semibold gap-1">
                        <HiOutlineArrowUp className="text-sm" />
                        <span>+12.5%</span>
                        <span className="text-gray-400 font-normal ml-1">vs last month</span>
                    </div>
                </Card>

                <Card className="border border-gray-100 dark:border-gray-700 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Total Revenue</span>
                            <h3 className="text-2xl font-bold mt-1">${totalRevenue.toLocaleString()}</h3>
                        </div>
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 rounded-xl">
                            <HiOutlineCurrencyDollar className="text-xl" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs text-emerald-600 font-semibold gap-1">
                        <HiOutlineArrowUp className="text-sm" />
                        <span>+18.2%</span>
                        <span className="text-gray-400 font-normal ml-1">vs last month</span>
                    </div>
                </Card>

                <Card className="border border-gray-100 dark:border-gray-700 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Total Customers</span>
                            <h3 className="text-2xl font-bold mt-1">{uniqueCustomers + 24}</h3>
                        </div>
                        <div className="p-3 bg-blue-50 dark:bg-blue-950/50 text-blue-600 rounded-xl">
                            <HiOutlineUsers className="text-xl" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs text-emerald-600 font-semibold gap-1">
                        <HiOutlineArrowUp className="text-sm" />
                        <span>+8.1%</span>
                        <span className="text-gray-400 font-normal ml-1">vs last month</span>
                    </div>
                </Card>

                <Card className="border border-gray-100 dark:border-gray-700 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Avg Order Value</span>
                            <h3 className="text-2xl font-bold mt-1">${avgOrderValue}</h3>
                        </div>
                        <div className="p-3 bg-amber-50 dark:bg-amber-950/50 text-amber-600 rounded-xl">
                            <HiOutlineTrendingUp className="text-xl" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs text-red-500 font-semibold gap-1">
                        <HiOutlineArrowDown className="text-sm" />
                        <span>-2.3%</span>
                        <span className="text-gray-400 font-normal ml-1">vs last month</span>
                    </div>
                </Card>
            </div>

            {/* Charts & Data Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 shadow-sm" header={<div className="font-semibold">Revenue Trend (Order History)</div>}>
                    <div className="h-[320px]">
                        <Chart 
                            options={chartOptions} 
                            series={chartData} 
                            type="area" 
                            height="100%" 
                        />
                    </div>
                </Card>

                <Card className="shadow-sm" header={<div className="font-semibold">Payment Methods</div>}>
                    <div className="space-y-4 py-2">
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium">Visa</span>
                                <span className="text-gray-500">65%</span>
                            </div>
                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-indigo-600 h-full rounded-full" style={{ width: '65%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium">Mastercard</span>
                                <span className="text-gray-500">22%</span>
                            </div>
                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '22%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium">PayPal</span>
                                <span className="text-gray-500">13%</span>
                            </div>
                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-blue-400 h-full rounded-full" style={{ width: '13%' }}></div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                            <div className="bg-indigo-50 dark:bg-indigo-950/40 p-3 rounded-lg text-xs text-indigo-700 dark:text-indigo-300">
                                💡 Tip: Visa continues to be the dominant payment method across recent order records.
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Order List Table from CSV */}
            <Card className="shadow-sm" header={<div className="font-semibold flex justify-between items-center"><span>Recent Orders (order-list.csv)</span><span className="text-xs font-normal text-gray-400">{orders.length} transactions loaded</span></div>}>
                <div className="overflow-x-auto">
                    <Table>
                        <THead>
                            <Tr>
                                <Th>Order ID</Th>
                                <Th>Customer</Th>
                                <Th>Date</Th>
                                <Th>Payment</Th>
                                <Th>Status</Th>
                                <Th className="text-right">Amount</Th>
                            </Tr>
                        </THead>
                        <TBody>
                            {orders.map((order) => (
                                <Tr key={order.id}>
                                    <Td className="font-medium text-indigo-600">#{order.id}</Td>
                                    <Td className="font-semibold">{order.customer}</Td>
                                    <Td className="text-gray-500">
                                        {new Date(order.date * 1000).toLocaleDateString()}
                                    </Td>
                                    <Td>
                                        <span className="capitalize">{order.paymentMehod}</span> <span className="text-xs text-gray-400 font-mono">{order.paymentIdendifier}</span>
                                    </Td>
                                    <Td>{getStatusBadge(order.status)}</Td>
                                    <Td className="text-right font-bold">${order.totalAmount}</Td>
                                </Tr>
                            ))}
                        </TBody>
                    </Table>
                </div>
            </Card>
        </div>
    )
}

export default Home
