const prisma = require("../prisma");
//controller functions for vehicle routes
exports.getAllVehicles = async (req, res) => {
  // Logic to get all vehicles
  try {
    const vehicles = await prisma.vehicle.findMany();

    res.json({
      status: "success",
      message: "Vehicles retrieved successfully",
      data: vehicles,
    });
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: { detail: "Unable to fetch vehicles" },
    });
  }
};

exports.getVehicleById = async (req, res) => {
  const vehicleId = parseInt(req.params.id, 10);
  // Logic to get a vehicle by ID
  if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid vehicle id",
    });
  }

  try {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: vehicleId },
    });

    if (!vehicle) {
      return res.status(404).json({
        status: "error",
        message: "vehicle not found",
      });
    }

    res.json({
      status: "success",
      message: "Vehicle retrieved successfully",
      data: vehicle,
    });
  } catch (error) {
    console.error("Error fetching Vehicle:", error);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: { detail: "Unable to fetch Vehicle" },
    });
  }
  //   res.send(`Get vehicle with ID: ${vehicleId}`);
};

exports.createVehicle = async (req, res) => {
  const { plateNumber, brand, model, vehicleType, capacity } = req.body;
  // Logic to create a new vehicle
  if (!brand) {
    return res.status(400).json({
      status: "error",
      message: "Invalid request body",
      error: {
        detail: "brand is required",
      },
    });
  }

  try {
    const newVehicle = await prisma.vehicle.create({
      data: {
        brand,
        model,
        vehicleType,
        capacity: capacity || null,
        plateNumber,
      },
    });

    // created
    res.status(201).json({
      status: "success",
      message: "Vehicle created successfully",
      data: newVehicle,
    });
  } catch (error) {
    console.error("Error creating Vehicle:", error);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: { detail: "Unable to create Vehicle" },
    });
  }
  //   res.send("Create a new vehicle");
};

exports.updateVehicle = async (req, res) => {
  const vehicleId = parseInt(req.params.id);
  const { plateNumber, brand, model, vehicleType, capacity, status } = req.body;
  // Logic to update a vehicle by ID
  if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid vehicle id",
    });
  }

  if (!brand || typeof capacity !== "number") {
    return res.status(400).json({
      status: "error",
      message: "Invalid request body",
      error: {
        detail: "brand is required and capacity must be a number",
      },
    });
  }

  try {
    const updatedVehicle = await prisma.vehicle.update({
      where: { id: roomId },
      data: {
        brand,
        model,
        vehicleType,
        capacity,
        status: typeof status === "boolean" ? status : undefined,
      },
    });

    res.json({
      status: "success",
      message: "Vehicle updated successfully",
      data: updatedVehicle,
    });
  } catch (error) {
    console.error("Error updating vehicle:", error);

    if (error.code === 'P2025') {
      return res.status(404).json({
        status: 'error',
        message: 'Vehicle not found',
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to update vehicle' },
    });
  }

  //   res.send(`Update vehicle with ID: ${vehicleId}`);
};

exports.deleteVehicle = async (req, res) => {
  // Logic to delete a vehicle by ID
  const vehicleId = parseInt(req.params.id, 10);

  if (isNaN(vehicleId)) {
    return res.status(400).json({
      status: 'error',
      message: 'Vehicle not found',
    });
  }

  try {
    const deletedVehicle = await prisma.vehicle.delete({
      where: { id: vehicleId },
    });

    res.json({
      status: 'success',
      message: 'Vehicle deleted successfully',
      data: deletedVehicle,
    });
  } catch (error) {
    console.error('Error deleting vehicle:', error);

    if (error.code === 'P2025') {
      return res.status(404).json({
        status: 'fail',
        message: 'Vehicle not found',
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: { detail: 'Unable to delete Vehicle' },
    });
  }
//   res.send(`Delete vehicle with ID: ${vehicleId}`);
};
