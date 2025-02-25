import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Loader } from "lucide-react";

const PopularDestinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fetch popular destinations from backend
    const fetchDestinations = async () => {
      try {
        const response = await axios.get("http://localhost:8000/popular-destinations");
        setDestinations(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch popular destinations.");
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="animate-spin w-10 h-10" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 mt-10">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Popular Travel Destinations</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((destination, index) => (
          <Card key={index} className="shadow-lg">
            <CardHeader>
              <h2 className="text-xl font-semibold">{destination.name}</h2>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{destination.description}</p>
              <p className="mt-2 text-gray-800">
                <strong>Visited by:</strong> {destination.visits} travelers
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PopularDestinations;
