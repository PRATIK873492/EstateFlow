import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertPropertySchema, 
  insertClientSchema, 
  insertBookingSchema,
  insertDocumentSchema,
  insertPaymentSchema,
  insertActivitySchema
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Properties routes
  app.get('/api/properties', isAuthenticated, async (req, res) => {
    try {
      const { search } = req.query;
      let properties;
      
      if (search && typeof search === 'string') {
        properties = await storage.searchProperties(search);
      } else {
        properties = await storage.getProperties();
      }
      
      res.json(properties);
    } catch (error) {
      console.error("Error fetching properties:", error);
      res.status(500).json({ message: "Failed to fetch properties" });
    }
  });

  app.get('/api/properties/:id', isAuthenticated, async (req, res) => {
    try {
      const property = await storage.getProperty(req.params.id);
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      console.error("Error fetching property:", error);
      res.status(500).json({ message: "Failed to fetch property" });
    }
  });

  app.post('/api/properties', isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = insertPropertySchema.parse(req.body);
      const property = await storage.createProperty(validatedData);
      
      // Log activity
      await storage.createActivity({
        userId: req.user.claims.sub,
        activityType: 'property_created',
        title: 'New property added',
        description: `Created property: ${property.name}`,
      });
      
      res.status(201).json(property);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating property:", error);
      res.status(500).json({ message: "Failed to create property" });
    }
  });

  app.patch('/api/properties/:id', isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = insertPropertySchema.partial().parse(req.body);
      const property = await storage.updateProperty(req.params.id, validatedData);
      
      // Log activity
      await storage.createActivity({
        userId: req.user.claims.sub,
        activityType: 'property_updated',
        title: 'Property updated',
        description: `Updated property: ${property.name}`,
      });
      
      res.json(property);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error updating property:", error);
      res.status(500).json({ message: "Failed to update property" });
    }
  });

  // Bookings routes
  app.get('/api/bookings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const bookings = await storage.getBookingsByUser(userId, user.role || 'client');
      res.json(bookings);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      res.status(500).json({ message: "Failed to fetch bookings" });
    }
  });

  app.get('/api/bookings/:id', isAuthenticated, async (req, res) => {
    try {
      const booking = await storage.getBooking(req.params.id);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      console.error("Error fetching booking:", error);
      res.status(500).json({ message: "Failed to fetch booking" });
    }
  });

  app.post('/api/bookings', isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      
      // Log activity
      await storage.createActivity({
        userId: req.user.claims.sub,
        bookingId: booking.id,
        activityType: 'booking_created',
        title: 'New booking created',
        description: 'A new property booking has been created',
      });
      
      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating booking:", error);
      res.status(500).json({ message: "Failed to create booking" });
    }
  });

  app.patch('/api/bookings/:id', isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = insertBookingSchema.partial().parse(req.body);
      const booking = await storage.updateBooking(req.params.id, validatedData);
      
      // Log activity
      await storage.createActivity({
        userId: req.user.claims.sub,
        bookingId: booking.id,
        activityType: 'booking_updated',
        title: 'Booking updated',
        description: 'Booking details have been updated',
      });
      
      res.json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error updating booking:", error);
      res.status(500).json({ message: "Failed to update booking" });
    }
  });

  // Documents routes
  app.get('/api/bookings/:bookingId/documents', isAuthenticated, async (req, res) => {
    try {
      const documents = await storage.getDocumentsByBooking(req.params.bookingId);
      res.json(documents);
    } catch (error) {
      console.error("Error fetching documents:", error);
      res.status(500).json({ message: "Failed to fetch documents" });
    }
  });

  app.post('/api/documents', isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = insertDocumentSchema.parse(req.body);
      const document = await storage.createDocument(validatedData);
      
      // Log activity
      await storage.createActivity({
        userId: req.user.claims.sub,
        bookingId: document.bookingId,
        activityType: 'document_created',
        title: 'Document created',
        description: `New document: ${document.documentName}`,
      });
      
      res.status(201).json(document);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating document:", error);
      res.status(500).json({ message: "Failed to create document" });
    }
  });

  // Payments routes
  app.get('/api/bookings/:bookingId/payments', isAuthenticated, async (req, res) => {
    try {
      const payments = await storage.getPaymentsByBooking(req.params.bookingId);
      res.json(payments);
    } catch (error) {
      console.error("Error fetching payments:", error);
      res.status(500).json({ message: "Failed to fetch payments" });
    }
  });

  app.post('/api/payments', isAuthenticated, async (req: any, res) => {
    try {
      const validatedData = insertPaymentSchema.parse(req.body);
      const payment = await storage.createPayment(validatedData);
      
      // Log activity
      await storage.createActivity({
        userId: req.user.claims.sub,
        bookingId: payment.bookingId,
        activityType: 'payment_created',
        title: 'Payment scheduled',
        description: `Payment of ₹${payment.amount} scheduled`,
      });
      
      res.status(201).json(payment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating payment:", error);
      res.status(500).json({ message: "Failed to create payment" });
    }
  });

  // Activities routes
  app.get('/api/activities', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = parseInt(req.query.limit as string) || 50;
      const activities = await storage.getActivitiesByUser(userId, limit);
      res.json(activities);
    } catch (error) {
      console.error("Error fetching activities:", error);
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  // User stats route
  app.get('/api/user/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const stats = await storage.getUserStats(userId, user.role || 'client');
      res.json(stats);
    } catch (error) {
      console.error("Error fetching user stats:", error);
      res.status(500).json({ message: "Failed to fetch user stats" });
    }
  });

  // Client profile routes
  app.get('/api/client/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const client = await storage.getClientByUserId(userId);
      res.json(client);
    } catch (error) {
      console.error("Error fetching client profile:", error);
      res.status(500).json({ message: "Failed to fetch client profile" });
    }
  });

  app.post('/api/client/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertClientSchema.parse({
        ...req.body,
        userId: userId,
      });
      
      const client = await storage.createClient(validatedData);
      res.status(201).json(client);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating client profile:", error);
      res.status(500).json({ message: "Failed to create client profile" });
    }
  });

  // Property valuation calculator
  app.post('/api/calculate-valuation', isAuthenticated, async (req, res) => {
    try {
      const { carpetArea, ratePerSqFt, floor } = req.body;
      
      if (!carpetArea || !ratePerSqFt || !floor) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const builtupArea = carpetArea * 1.2; // 20% loading
      
      // Floor premium calculations
      let floorPremium = 0;
      if (floor >= 5 && floor <= 10) {
        floorPremium = 0.05; // 5%
      } else if (floor >= 11 && floor <= 15) {
        floorPremium = 0.08; // 8%
      } else if (floor >= 16) {
        floorPremium = 0.12; // 12%
      }

      const baseValue = builtupArea * ratePerSqFt;
      const premiumAmount = baseValue * floorPremium;
      const totalValue = baseValue + premiumAmount;
      
      // Calculate additional charges
      const stampDuty = totalValue * 0.05; // 5%
      const registration = totalValue * 0.01; // 1%

      const result = {
        carpetArea,
        builtupArea: Math.round(builtupArea),
        baseRate: ratePerSqFt,
        floorPremium: `${floorPremium * 100}%`,
        totalValue: Math.round(totalValue),
        stampDuty: Math.round(stampDuty),
        registration: Math.round(registration),
        grandTotal: Math.round(totalValue + stampDuty + registration),
      };

      res.json(result);
    } catch (error) {
      console.error("Error calculating valuation:", error);
      res.status(500).json({ message: "Failed to calculate valuation" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
