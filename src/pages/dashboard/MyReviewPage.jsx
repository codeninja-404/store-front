import { Eye, Edit, Trash } from "lucide-react"; // Import icons from Lucide
import CustomTable from "@/components/table/CustomTable";
import { Helmet } from "react-helmet-async";
import PageTitle from "@/shared/PageTitle";

const MyReviewsPage = () => {
  const columns = [
    { key: "review", title: "My Review", dataIndex: "review" },
    { key: "rating", title: "Rating", dataIndex: "rating" },
    {
      key: "actions",
      title: "Actions",
      dataIndex: "actions",
      render: (_, record) => (
        <div className="flex space-x-2">
          {/* View button */}
          <button
            onClick={() => handleView(record.key)}
            className="border-2 text-gray-400 border-gray-400 p-2 rounded-lg "
          >
            <Eye className="h-5 w-5" />
          </button>

          {/* Edit button */}
          <button
            onClick={() => handleEdit(record.key)}
            className="border-2 text-gray-400 border-gray-400 p-2 rounded-lg"
          >
            <Edit className="h-5 w-5" />
          </button>

          {/* Delete button */}
          <button
            onClick={() => handleDelete(record.key)}
            className="border-2 text-gray-400 border-gray-400 p-2 rounded-lg"
          >
            <Trash className="h-5 w-5" />
          </button>
        </div>
      ),
    },
  ];

  const data = [
    {
      key: 1,
      review: "Review #001 - Amazing Hotel Experience",
      rating: "5/5",
    },
    {
      key: 2,
      review: "Review #002 - Great Paris Tour",
      rating: "4.5/5",
    },
    {
      key: 3,
      review: "Review #003 - Incredible Grand Canyon Adventure",
      rating: "5/5",
    },
    {
      key: 4,
      review: "Review #004 - Tokyo City Tour Was Amazing",
      rating: "4/5",
    },
    {
      key: 5,
      review: "Review #005 - Broadway Show Was a Blast",
      rating: "5/5",
    },
    {
      key: 6,
      review: "Review #006 - Santorini Stay Was Beautiful",
      rating: "4.5/5",
    },
    {
      key: 7,
      review: "Review #007 - Bali Adventure Was a Thrill",
      rating: "4.7/5",
    },
    {
      key: 8,
      review: "Review #008 - Iceland Lights Were Magical",
      rating: "5/5",
    },
    {
      key: 9,
      review: "Review #009 - Rome Tour Was Enlightening",
      rating: "4.8/5",
    },
    {
      key: 10,
      review: "Review #010 - Maldives Resort Was Pure Heaven",
      rating: "5/5",
    },
  ];

  // Action Handlers
  const handleView = (key) => {
    alert(`Viewing review with ID: ${key}`);
  };

  const handleEdit = (key) => {
    alert(`Editing review with ID: ${key}`);
  };

  const handleDelete = (key) => {
    if (window.confirm(`Are you sure you want to delete review ID: ${key}?`)) {
      alert(`Deleted review with ID: ${key}`);
    }
  };

  return (
    <div>
      <Helmet>
        <title>Storage Room - My Reviews</title>
      </Helmet>
      <div className=" mt-10 lg:mt-0">
        <PageTitle title="Your Reviews" />
        <CustomTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default MyReviewsPage;
