import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock user data for demo purposes
  const mockUsers = [
    {
      id: '1',
      email: 'john@company.com',
      password: 'password123',
      name: 'John Doe',
      role: 'employee'
    },
    {
      id: '2',
      email: 'sarah@company.com',
      password: 'password123',
      name: 'Sarah Johnson',
      role: 'manager'
    },
    {
      id: '3',
      email: 'admin@company.com',
      password: 'password123',
      name: 'Admin User',
      role: 'admin'
    }
  ];

  // Test function to verify login credentials
  const testLoginCredentials = () => {
    console.log('=== LOGIN CREDENTIALS TEST ===');
    console.log('Available users:');
    mockUsers.forEach(user => {
      console.log(`- Email: "${user.email}" | Password: "${user.password}" | Role: ${user.role}`);
    });
    console.log('=== END TEST ===');
  };

  // Run test on component mount
  useEffect(() => {
    testLoginCredentials();
  }, []);

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('pems_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Trim and normalize email
      const normalizedEmail = email.trim().toLowerCase();
      
      // Debug logging
      console.log('Login attempt:', { email, normalizedEmail, password });
      console.log('Available users:', mockUsers.map(u => ({ email: u.email, password: u.password })));
      
      // Find user in mock data
      const foundUser = mockUsers.find(
        user => user.email.toLowerCase() === normalizedEmail && user.password === password
      );

      console.log('Found user:', foundUser);

      if (!foundUser) {
        // Check if email exists but password is wrong
        const userExists = mockUsers.find(user => user.email.toLowerCase() === normalizedEmail);
        console.log('User exists check:', userExists);
        
        if (userExists) {
          throw new Error('Incorrect password. Please try again.');
        } else {
          throw new Error('Email not found. Please check your email address.');
        }
      }

      // Remove password from user object
      const { password: _, ...userWithoutPassword } = foundUser;
      
      setUser(userWithoutPassword);
      localStorage.setItem('pems_user', JSON.stringify(userWithoutPassword));
      
      toast.success('Login successful!');
      return userWithoutPassword;
    } catch (error) {
      toast.error(error.message || 'Login failed');
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('pems_user');
    toast.success('Logged out successfully');
  };

  const updateProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('pems_user', JSON.stringify(updatedUser));
    toast.success('Profile updated successfully');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 