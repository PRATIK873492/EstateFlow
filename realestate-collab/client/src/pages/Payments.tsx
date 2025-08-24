import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CreditCard, Calendar, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data - in real app this would come from API
const mockPayments = [
  {
    id: '1',
    propertyName: 'Skyline Residency, Unit 15B',
    paymentType: 'Second Installment',
    amount: 2500000,
    dueDate: '2024-01-25',
    status: 'pending',
    description: 'Second installment payment for property purchase',
  },
  {
    id: '2',
    propertyName: 'Skyline Residency, Unit 15B',
    paymentType: 'Stamp Duty',
    amount: 1050000,
    dueDate: '2024-02-01',
    status: 'pending',
    description: '5% stamp duty for property registration',
  },
  {
    id: '3',
    propertyName: 'Commercial Plaza, Office 204',
    paymentType: 'Registration Fee',
    amount: 95000,
    dueDate: '2024-01-20',
    status: 'completed',
    description: '1% registration fee for commercial property',
  },
];

const paymentProgress = [
  { stage: 'Token Amount', completed: true, amount: 500000 },
  { stage: 'First Installment', completed: true, amount: 5000000 },
  { stage: 'Second Installment', completed: false, amount: 2500000 },
  { stage: 'Final Payment', completed: false, amount: 7000000 },
];

export default function Payments() {
  const { toast } = useToast();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-800 hover:bg-red-200';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  const handleMakePayment = (paymentId: string) => {
    toast({
      title: "Payment Gateway",
      description: `Redirecting to payment gateway for payment ${paymentId}`,
    });
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)} L`;
    } else {
      return `₹${amount.toLocaleString()}`;
    }
  };

  const getDaysRemaining = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div data-testid="payments-page">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Payments & Fees</h1>
        <p className="text-gray-600 mt-1">Track payment schedules and manage property-related fees</p>
      </div>

      {/* Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Paid Amount</p>
                <p className="text-2xl font-bold text-gray-900">₹55.95 L</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Pending Amount</p>
                <p className="text-2xl font-bold text-gray-900">₹35.5 L</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-primary-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total Investment</p>
                <p className="text-2xl font-bold text-gray-900">₹2.1 Cr</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Payments */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertCircle className="mr-2 text-yellow-500" size={20} />
            Pending Payments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockPayments.filter(p => p.status === 'pending').map((payment) => {
              const daysRemaining = getDaysRemaining(payment.dueDate);
              return (
                <div
                  key={payment.id}
                  className={`p-4 rounded-lg border-l-4 ${
                    daysRemaining <= 3 ? 'border-red-500 bg-red-50' : 'border-yellow-500 bg-yellow-50'
                  }`}
                  data-testid={`pending-payment-${payment.id}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900" data-testid={`payment-type-${payment.id}`}>
                        {payment.paymentType}
                      </h3>
                      <p className="text-gray-600 mb-2" data-testid={`payment-property-${payment.id}`}>
                        {payment.propertyName}
                      </p>
                      <p className="text-sm text-gray-500 mb-3">{payment.description}</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar size={16} className="mr-1" />
                          <span>Due: {new Date(payment.dueDate).toLocaleDateString()}</span>
                        </div>
                        <Badge className={daysRemaining <= 3 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}>
                          {daysRemaining > 0 ? `${daysRemaining} days left` : 'Overdue'}
                        </Badge>
                      </div>
                    </div>
                    <div className="ml-6 text-right">
                      <p className="text-2xl font-bold text-gray-900" data-testid={`payment-amount-${payment.id}`}>
                        {formatCurrency(payment.amount)}
                      </p>
                      <Button
                        onClick={() => handleMakePayment(payment.id)}
                        className="mt-2"
                        data-testid={`pay-button-${payment.id}`}
                      >
                        Make Payment
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Payment Timeline */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Payment Timeline - Skyline Residency</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {paymentProgress.map((stage, index) => (
              <div key={stage.stage} className="flex items-center" data-testid={`payment-stage-${index}`}>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  stage.completed ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {stage.completed ? (
                    <CheckCircle className="w-5 h-5 text-white" />
                  ) : (
                    <span className="text-white font-bold">{index + 1}</span>
                  )}
                </div>
                <div className="ml-4 flex-1">
                  <h4 className={`text-sm font-medium ${
                    stage.completed ? 'text-green-700' : 'text-gray-500'
                  }`}>
                    {stage.stage}
                  </h4>
                  <p className="text-sm text-gray-500">{formatCurrency(stage.amount)}</p>
                </div>
                {stage.completed && (
                  <Badge className="bg-green-100 text-green-800">
                    Completed
                  </Badge>
                )}
              </div>
            ))}
          </div>
          <div className="mt-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Payment Progress</span>
              <span>50% Complete</span>
            </div>
            <Progress value={50} className="w-full" />
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockPayments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                data-testid={`payment-history-${payment.id}`}
              >
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    payment.status === 'completed' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    {payment.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-yellow-600" />
                    )}
                  </div>
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-gray-900">{payment.paymentType}</h4>
                    <p className="text-sm text-gray-500">{payment.propertyName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{formatCurrency(payment.amount)}</p>
                  <Badge className={getStatusColor(payment.status)}>
                    {payment.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
