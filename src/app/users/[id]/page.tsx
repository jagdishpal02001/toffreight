"use client"

import type React from "react"
import { useEffect, useState, useContext } from "react"
import { useParams } from "next/navigation"
import ApiContext from "@/contexts/APIContext/ApiContext"
import { APIEndpoints } from "@/Helpers/Constants"
// import DocumentsTable from "@/components/Document/DocumentTable"
// import AdminDocumentManager from "@/components/Document/AdminDocumentManager"
import { User, Mail, Package, CheckCircle, Phone, Flag, Building, Calendar } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import BackButton from "@/components/HelperComponents/BackButton"

// User Detail Interface
interface UserDetail {
  id: string
  name: string
  email: string
  orderCount: number
  completedOrders: number
  mobileNumber: string
  countryCode: string
  country: string
  companyName: string
  profilePicture: string
  isVerified: boolean
  createdAt: string
}

const UserDetailPage: React.FC = () => {
  const { id } = useParams()
  const { CallAPIEndpoint } = useContext(ApiContext)
  const [user, setUser] = useState<UserDetail | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    CallAPIEndpoint({
      name: APIEndpoints.getSingleUser,
      method: "GET",
      urlExt: `/${id}`,
      useAuth: true,
    })
      .then((resp: UserDetail) => {
        setUser(resp)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [CallAPIEndpoint, id])


  const formatDate = (dateStr: string) => {
    if (!dateStr) return "-"
    const d = new Date(dateStr)
    return d.toLocaleDateString()
  }

  if (loading || !user) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Skeleton className="w-[600px] h-[400px]" />
      </div>
    )
  }

  return (
    <div className="p-4 max-w-6xl mx-auto space-y-8">
      <Card className="overflow-hidden">
        <CardHeader className="bg-gray-100">
          <CardTitle className="text-2xl font-bold flex items-left">
            <BackButton/>
            User Details
            {user.isVerified && (
              <Badge variant="secondary" className="ml-2">
                Verified
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="w-24 h-24 border-2 border-gray-200">
              <AvatarImage src={user.profilePicture} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
              <UserInfoItem icon={<User className="w-4 h-4" />} label="Name" value={user.name} />
              <UserInfoItem icon={<Mail className="w-4 h-4" />} label="Email" value={user.email} />
              <UserInfoItem
                icon={<Package className="w-4 h-4" />}
                label="Orders Count"
                value={user.orderCount?.toString()}
              />
              <UserInfoItem
                icon={<CheckCircle className="w-4 h-4" />}
                label="Completed Orders"
                value={user.completedOrders?.toString()}
              />
              <UserInfoItem
                icon={<Phone className="w-4 h-4" />}
                label="Mobile Number"
                value={`+91 ${user.mobileNumber}`}
              />
              <UserInfoItem icon={<Flag className="w-4 h-4" />} label="Country" value={user.country} />
              <UserInfoItem icon={<Building className="w-4 h-4" />} label="Company Name" value={user.companyName} />
              <UserInfoItem icon={<Calendar className="w-4 h-4" />} label="Joined" value={formatDate(user.createdAt)} />
            </div>
          </div>
        </CardContent>
      </Card>
   
    </div>
  )
}

const UserInfoItem: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="flex items-center space-x-2">
    {icon}
    <span className="font-medium">{label}:</span>
    <span className="text-gray-600">{value}</span>
  </div>
)

export default UserDetailPage

