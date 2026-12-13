//Aggregation pipelines (use aggregation to solve)
//we use aggregation to access/ transform data asross multiple stages or multi-stage transformations.
orders
{
  _id,
  userId,
  category,
  productName,
  amount,
  status,
  createdAt
}
//1. Count Total Orders
db.orders.aggregate([
    {
        $count:"totalorders"
    }
])

// 2. Count Orders By Status
db.orders.aggregate([
    {
        $group:{
            _id: "$status",
            count: { $sum: 1 }
        }
    }
])
db.orders.aggregate([
    {
        $match:{
            name:"I-phone"
        }
    }
])