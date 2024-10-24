import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import CommonPagesTitle from "@/components/shared/CommonPagesTitle";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const recentBookingsData = [
  {
    id: 1,
    date: "12.10.2024",
    name: "Mehedi Hassan",
    email: "dreammehedihassan@gmail.com",
    phoneNumber: "(+880) 1830143234",
    countryCode: "33011",
    zipCode: "1944",
    address: "Mirzapur, Tangail, Dhaka, Bangladesh",
  },
  {
    id: 2,
    date: "13.10.2024",
    name: "Sarah Khan",
    email: "sarah.khan@example.com",
    phoneNumber: "(+880) 1830143235",
    countryCode: "33012",
    zipCode: "1945",
    address: "Dhaka, Bangladesh",
  },
  {
    id: 3,
    date: "14.10.2024",
    name: "Riyad Rahman",
    email: "riyad.rahman@example.com",
    phoneNumber: "(+880) 1830143236",
    countryCode: "33013",
    zipCode: "1946",
    address: "Chittagong, Bangladesh",
  },
  {
    id: 4,
    date: "15.10.2024",
    name: "Anika Sultana",
    email: "anika.sultana@example.com",
    phoneNumber: "(+880) 1830143237",
    countryCode: "33014",
    zipCode: "1947",
    address: "Sylhet, Bangladesh",
  },
  {
    id: 5,
    date: "16.10.2024",
    name: "Fahim Ahmed",
    email: "fahim.ahmed@example.com",
    phoneNumber: "(+880) 1830143238",
    countryCode: "33015",
    zipCode: "1948",
    address: "Rajshahi, Bangladesh",
  },
  {
    id: 6,
    date: "17.10.2024",
    name: "Tania Jahan",
    email: "tania.jahan@example.com",
    phoneNumber: "(+880) 1830143239",
    countryCode: "33016",
    zipCode: "1949",
    address: "Barisal, Bangladesh",
  },
  {
    id: 7,
    date: "18.10.2024",
    name: "Shakib Al Hasan",
    email: "shakib.ahmed@example.com",
    phoneNumber: "(+880) 1830143240",
    countryCode: "33017",
    zipCode: "1950",
    address: "Khulna, Bangladesh",
  },
  {
    id: 8,
    date: "19.10.2024",
    name: "Nabila Ahmed",
    email: "nabila.ahmed@example.com",
    phoneNumber: "(+880) 1830143241",
    countryCode: "33018",
    zipCode: "1951",
    address: "Cox's Bazar, Bangladesh",
  },
  {
    id: 9,
    date: "20.10.2024",
    name: "Rahul Dutta",
    email: "rahul.dutta@example.com",
    phoneNumber: "(+880) 1830143242",
    countryCode: "33019",
    zipCode: "1952",
    address: "Narayanganj, Bangladesh",
  },
  {
    id: 10,
    date: "21.10.2024",
    name: "Shahnaz Parveen",
    email: "shahnaz.parveen@example.com",
    phoneNumber: "(+880) 1830143243",
    countryCode: "33020",
    zipCode: "1953",
    address: "Mymensingh, Bangladesh",
  },
];

function OrderList() {
  return (
    <section className="rounded-lg border border-gray-200 shadow-md bg-white">
      <CommonPagesTitle name="Order List" />

      {/* filter order list data */}
      <div className="flex flex-col lg:flex-row items-start justify-between lg:items-center my-5 gap-5">
        {/* filter */}
        <div className="bg-white rounded-md border flex flex-wrap items-center text-sm font-semibold *:px-6 *:py-[26px] gap-5">
          <button className="border-r">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M3 4.6C3 4.03995 3 3.75992 3.10899 3.54601C3.20487 3.35785 3.35785 3.20487 3.54601 3.10899C3.75992 3 4.03995 3 4.6 3H19.4C19.9601 3 20.2401 3 20.454 3.10899C20.6422 3.20487 20.7951 3.35785 20.891 3.54601C21 3.75992 21 4.03995 21 4.6V6.33726C21 6.58185 21 6.70414 20.9724 6.81923C20.9479 6.92127 20.9075 7.01881 20.8526 7.10828C20.7908 7.2092 20.7043 7.29568 20.5314 7.46863L14.4686 13.5314C14.2957 13.7043 14.2092 13.7908 14.1474 13.8917C14.0925 13.9812 14.0521 14.0787 14.0276 14.1808C14 14.2959 14 14.4182 14 14.6627V17L10 21V14.6627C10 14.4182 10 14.2959 9.97237 14.1808C9.94787 14.0787 9.90747 13.9812 9.85264 13.8917C9.7908 13.7908 9.70432 13.7043 9.53137 13.5314L3.46863 7.46863C3.29568 7.29568 3.2092 7.2092 3.14736 7.10828C3.09253 7.01881 3.05213 6.92127 3.02763 6.81923C3 6.70414 3 6.58185 3 6.33726V4.6Z"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <span className="border-r">FIlter By</span>
          <Select>
            <SelectTrigger className="w-[120px] !h-auto !rounded-none px-6 py-[26px] !border-0 !ring-0 !border-r">
              <SelectValue placeholder="Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>{new Date().toDateString()}</SelectLabel>
                <SelectItem value="Mon Oct 14 2024">Mon Oct 14 2024</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[180px] !h-auto !rounded-none px-6 py-[26px] !border-0 !ring-0 md:!border-r">
              <SelectValue placeholder="Order Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[180px] !h-auto !rounded-none px-6 py-[26px] !border-0 !ring-0 !border-r">
              <SelectValue placeholder="Order Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="active">Active</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <div className="text-[#ED2C15] flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M9 3.75V0.75L5.25 4.5L9 8.25V5.25C11.4825 5.25 13.5 7.2675 13.5 9.75C13.5 12.2325 11.4825 14.25 9 14.25C6.5175 14.25 4.5 12.2325 4.5 9.75H3C3 13.065 5.685 15.75 9 15.75C12.315 15.75 15 13.065 15 9.75C15 6.435 12.315 3.75 9 3.75Z"
                fill="#ED2C15"
              />
            </svg>
            Reset Filter
          </div>
        </div>
        {/* add user dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="!px-10 !py-6">Add User</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="mb-7 text-lg font-medium">
                Add User
              </DialogTitle>
            </DialogHeader>
            <form className="w-full grid grid-cols-2 gap-5">
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="name">Name</Label>
                <Input type="text" id="name" placeholder="Name" />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="email">E-Mail</Label>
                <Input type="email" id="email" placeholder="E-Mail" />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="phoneNumber">Phone Number</Label>
                <Input
                  type="number"
                  id="phoneNumber"
                  placeholder="Phone Number"
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="countryCode">Country Code</Label>
                <Input
                  type="text"
                  id="countryCode"
                  placeholder="Country Code"
                />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="zipCode">Zip Code</Label>
                <Input type="text" id="zipCode" placeholder="Zip Code" />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="address">Address</Label>
                <Input type="text" id="address" placeholder="Address" />
              </div>
              <Button className="col-span-2 ml-auto">Save</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* order list table */}
      <div className="rounded-md w-full h-auto overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="uppercase text-sm *:text-white bg-primary hover:!bg-primary">
              <TableHead>DATE</TableHead>
              <TableHead>NAME</TableHead>
              <TableHead className="min-w-[150px]">E-MAIL</TableHead>
              <TableHead>PHONE NUMBER</TableHead>
              <TableHead>COUNTRY CODE</TableHead>
              <TableHead>ZIP CODE</TableHead>
              <TableHead className="min-w-[180px]">ADDRESS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentBookingsData.map((recentBooking) => (
              <TableRow
                key={recentBooking.id}
                className={`text-muted-foreground ${
                  recentBooking.id % 2 == 0 ? "bg-[#EEF8FF]" : "bg-white"
                }`}
              >
                <TableCell>{recentBooking.date}</TableCell>
                <TableCell>{recentBooking.name}</TableCell>
                <TableCell>{recentBooking.email}</TableCell>
                <TableCell>{recentBooking.phoneNumber}</TableCell>
                <TableCell>{recentBooking.countryCode}</TableCell>
                <TableCell>{recentBooking.zipCode}</TableCell>
                <TableCell>{recentBooking.address}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* pagination */}
        <Pagination className="py-5 bg-white ml-auto flex justify-end w-full items-end pr-5">
          <PaginationContent>
            <PaginationItem className="my-transition hover:bg-primary hover:text-white p-2 border rounded-sm text-muted-foreground size-10 flex justify-center items-center text-center">
              <ChevronLeft />
            </PaginationItem>
            <PaginationItem className="my-transition hover:bg-primary hover:text-white p-2 border rounded-sm text-muted-foreground size-10 flex justify-center items-center text-center text-white bg-primary">
              1
            </PaginationItem>
            <PaginationItem className="my-transition hover:bg-primary hover:text-white p-2 border rounded-sm text-muted-foreground size-10 flex justify-center items-center text-center">
              2
            </PaginationItem>
            <PaginationItem className="my-transition hover:bg-primary hover:text-white p-2 border rounded-sm text-muted-foreground size-10 flex justify-center items-center text-center">
              3
            </PaginationItem>
            <PaginationItem className="my-transition hover:bg-primary hover:text-white p-2 border rounded-sm text-muted-foreground size-10 flex justify-center items-center text-center">
              <ChevronRight />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </section>
  );
}

export default OrderList;
