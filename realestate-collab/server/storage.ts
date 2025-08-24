import {
  users,
  properties,
  clients,
  bookings,
  documents,
  payments,
  activities,
  type User,
  type UpsertUser,
  type Property,
  type InsertProperty,
  type Client,
  type InsertClient,
  type Booking,
  type InsertBooking,
  type Document,
  type InsertDocument,
  type Payment,
  type InsertPayment,
  type Activity,
  type InsertActivity,
  type PropertyWithDetails,
  type BookingWithDetails,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, like, ilike, or } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Property operations
  getProperties(): Promise<PropertyWithDetails[]>;
  getProperty(id: string): Promise<PropertyWithDetails | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updateProperty(id: string, property: Partial<InsertProperty>): Promise<Property>;
  deleteProperty(id: string): Promise<void>;
  searchProperties(query: string): Promise<PropertyWithDetails[]>;
  
  // Client operations
  getClients(): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  getClientByUserId(userId: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, client: Partial<InsertClient>): Promise<Client>;
  
  // Booking operations
  getBookings(): Promise<BookingWithDetails[]>;
  getBooking(id: string): Promise<BookingWithDetails | undefined>;
  getBookingsByUser(userId: string, role: string): Promise<BookingWithDetails[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking>;
  
  // Document operations
  getDocuments(): Promise<Document[]>;
  getDocumentsByBooking(bookingId: string): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocument(id: string, document: Partial<InsertDocument>): Promise<Document>;
  
  // Payment operations
  getPayments(): Promise<Payment[]>;
  getPaymentsByBooking(bookingId: string): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment>;
  
  // Activity operations
  getActivities(limit?: number): Promise<Activity[]>;
  getActivitiesByUser(userId: string, limit?: number): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  
  // Analytics operations
  getUserStats(userId: string, role: string): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Property operations
  async getProperties(): Promise<PropertyWithDetails[]> {
    const results = await db
      .select()
      .from(properties)
      .leftJoin(users, eq(properties.builderId, users.id))
      .orderBy(desc(properties.createdAt));
    
    return results.map(result => ({
      ...result.properties,
      builder: result.users || undefined,
    }));
  }

  async getProperty(id: string): Promise<PropertyWithDetails | undefined> {
    const [result] = await db
      .select()
      .from(properties)
      .leftJoin(users, eq(properties.builderId, users.id))
      .where(eq(properties.id, id));
    
    if (!result) return undefined;
    
    return {
      ...result.properties,
      builder: result.users || undefined,
    };
  }

  async createProperty(property: InsertProperty): Promise<Property> {
    const [newProperty] = await db.insert(properties).values(property).returning();
    return newProperty;
  }

  async updateProperty(id: string, property: Partial<InsertProperty>): Promise<Property> {
    const [updated] = await db
      .update(properties)
      .set({ ...property, updatedAt: new Date() })
      .where(eq(properties.id, id))
      .returning();
    return updated;
  }

  async deleteProperty(id: string): Promise<void> {
    await db.delete(properties).where(eq(properties.id, id));
  }

  async searchProperties(query: string): Promise<PropertyWithDetails[]> {
    const results = await db
      .select()
      .from(properties)
      .leftJoin(users, eq(properties.builderId, users.id))
      .where(
        or(
          ilike(properties.name, `%${query}%`),
          ilike(properties.address, `%${query}%`)
        )
      )
      .orderBy(desc(properties.createdAt));
    
    return results.map(result => ({
      ...result.properties,
      builder: result.users || undefined,
    }));
  }

  // Client operations
  async getClients(): Promise<Client[]> {
    return await db.select().from(clients).orderBy(desc(clients.createdAt));
  }

  async getClient(id: string): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.id, id));
    return client;
  }

  async getClientByUserId(userId: string): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.userId, userId));
    return client;
  }

  async createClient(client: InsertClient): Promise<Client> {
    const [newClient] = await db.insert(clients).values(client).returning();
    return newClient;
  }

  async updateClient(id: string, client: Partial<InsertClient>): Promise<Client> {
    const [updated] = await db
      .update(clients)
      .set({ ...client, updatedAt: new Date() })
      .where(eq(clients.id, id))
      .returning();
    return updated;
  }

  // Booking operations
  async getBookings(): Promise<BookingWithDetails[]> {
    const results = await db
      .select()
      .from(bookings)
      .leftJoin(properties, eq(bookings.propertyId, properties.id))
      .leftJoin(clients, eq(bookings.clientId, clients.id))
      .leftJoin(users, eq(bookings.agentId, users.id))
      .orderBy(desc(bookings.createdAt));
    
    return results.map(result => ({
      ...result.bookings,
      property: result.properties || undefined,
      client: result.clients || undefined,
      agent: result.users || undefined,
    }));
  }

  async getBooking(id: string): Promise<BookingWithDetails | undefined> {
    const [result] = await db
      .select()
      .from(bookings)
      .leftJoin(properties, eq(bookings.propertyId, properties.id))
      .leftJoin(clients, eq(bookings.clientId, clients.id))
      .leftJoin(users, eq(bookings.agentId, users.id))
      .where(eq(bookings.id, id));
    
    if (!result) return undefined;
    
    return {
      ...result.bookings,
      property: result.properties || undefined,
      client: result.clients || undefined,
      agent: result.users || undefined,
    };
  }

  async getBookingsByUser(userId: string, role: string): Promise<BookingWithDetails[]> {
    let whereCondition;
    
    if (role === 'agent') {
      whereCondition = eq(bookings.agentId, userId);
    } else if (role === 'client') {
      // First get client record
      const client = await this.getClientByUserId(userId);
      if (!client) return [];
      whereCondition = eq(bookings.clientId, client.id);
    } else {
      return [];
    }

    const results = await db
      .select()
      .from(bookings)
      .leftJoin(properties, eq(bookings.propertyId, properties.id))
      .leftJoin(clients, eq(bookings.clientId, clients.id))
      .leftJoin(users, eq(bookings.agentId, users.id))
      .where(whereCondition)
      .orderBy(desc(bookings.createdAt));
    
    return results.map(result => ({
      ...result.bookings,
      property: result.properties || undefined,
      client: result.clients || undefined,
      agent: result.users || undefined,
    }));
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking> {
    const [updated] = await db
      .update(bookings)
      .set({ ...booking, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();
    return updated;
  }

  // Document operations
  async getDocuments(): Promise<Document[]> {
    return await db.select().from(documents).orderBy(desc(documents.createdAt));
  }

  async getDocumentsByBooking(bookingId: string): Promise<Document[]> {
    return await db
      .select()
      .from(documents)
      .where(eq(documents.bookingId, bookingId))
      .orderBy(desc(documents.createdAt));
  }

  async createDocument(document: InsertDocument): Promise<Document> {
    const [newDocument] = await db.insert(documents).values(document).returning();
    return newDocument;
  }

  async updateDocument(id: string, document: Partial<InsertDocument>): Promise<Document> {
    const [updated] = await db
      .update(documents)
      .set({ ...document, updatedAt: new Date() })
      .where(eq(documents.id, id))
      .returning();
    return updated;
  }

  // Payment operations
  async getPayments(): Promise<Payment[]> {
    return await db.select().from(payments).orderBy(desc(payments.createdAt));
  }

  async getPaymentsByBooking(bookingId: string): Promise<Payment[]> {
    return await db
      .select()
      .from(payments)
      .where(eq(payments.bookingId, bookingId))
      .orderBy(desc(payments.dueDate));
  }

  async createPayment(payment: InsertPayment): Promise<Payment> {
    const [newPayment] = await db.insert(payments).values(payment).returning();
    return newPayment;
  }

  async updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment> {
    const [updated] = await db
      .update(payments)
      .set({ ...payment, updatedAt: new Date() })
      .where(eq(payments.id, id))
      .returning();
    return updated;
  }

  // Activity operations
  async getActivities(limit: number = 50): Promise<Activity[]> {
    return await db
      .select()
      .from(activities)
      .orderBy(desc(activities.createdAt))
      .limit(limit);
  }

  async getActivitiesByUser(userId: string, limit: number = 50): Promise<Activity[]> {
    return await db
      .select()
      .from(activities)
      .where(eq(activities.userId, userId))
      .orderBy(desc(activities.createdAt))
      .limit(limit);
  }

  async createActivity(activity: InsertActivity): Promise<Activity> {
    const [newActivity] = await db.insert(activities).values(activity).returning();
    return newActivity;
  }

  // Analytics operations
  async getUserStats(userId: string, role: string): Promise<any> {
    if (role === 'client') {
      const client = await this.getClientByUserId(userId);
      if (!client) {
        return {
          activeProperties: 0,
          completedDeals: 0,
          pendingActions: 0,
          totalInvestment: 0
        };
      }

      const userBookings = await db
        .select()
        .from(bookings)
        .where(eq(bookings.clientId, client.id));

      const activeProperties = userBookings.filter(b => b.status === 'active').length;
      const completedDeals = userBookings.filter(b => b.status === 'completed').length;
      const pendingActions = await db
        .select()
        .from(documents)
        .leftJoin(bookings, eq(documents.bookingId, bookings.id))
        .where(
          and(
            eq(bookings.clientId, client.id),
            eq(documents.status, 'pending')
          )
        );

      // Calculate total investment from property valuations
      const propertyIds = userBookings.map(b => b.propertyId);
      let totalInvestment = 0;
      
      if (propertyIds.length > 0) {
        const propertyValues = await db
          .select({ valuation: properties.valuation })
          .from(properties)
          .where(eq(properties.id, propertyIds[0])); // Simplified for now
        
        totalInvestment = propertyValues.reduce((sum, p) => sum + Number(p.valuation), 0);
      }

      return {
        activeProperties,
        completedDeals,
        pendingActions: pendingActions.length,
        totalInvestment
      };
    }

    // Default stats for other roles
    return {
      activeProperties: 0,
      completedDeals: 0,
      pendingActions: 0,
      totalInvestment: 0
    };
  }
}

export const storage = new DatabaseStorage();
