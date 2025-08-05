import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Shield, ShieldAlert, ShieldCheck, Lock, Globe, Calendar, Key, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { mockData } from "../data/mock";
import { useToast } from "../hooks/use-toast";

const SecurityChecker = () => {
  const [url, setUrl] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState(null);
  const { toast } = useToast();

  const handleCheck = async () => {
    if (!url) {
      toast({
        title: "Error",
        description: "Please enter a valid URL",
        variant: "destructive",
      });
      return;
    }

    setIsChecking(true);
    
    // Simulate API call with mock data
    setTimeout(() => {
      const mockResult = mockData.getSecurityInfo(url);
      setResult(mockResult);
      setIsChecking(false);
      
      toast({
        title: "Analysis Complete",
        description: `Security check completed for ${url}`,
      });
    }, 2000);
  };

  const formatUrl = (inputUrl) => {
    if (!inputUrl.startsWith('http://') && !inputUrl.startsWith('https://')) {
      return `https://${inputUrl}`;
    }
    return inputUrl;
  };

  const getSecurityScore = (result) => {
    if (!result) return 0;
    let score = 0;
    if (result.isHttps) score += 30;
    if (result.certificate.isValid) score += 25;
    if (result.certificate.hasCorrectDomain) score += 20;
    if (result.securityHeaders.hsts) score += 10;
    if (result.securityHeaders.xFrameOptions) score += 5;
    if (result.securityHeaders.contentSecurityPolicy) score += 10;
    return score;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadge = (score) => {
    if (score >= 80) return { variant: "default", text: "Excellent", className: "bg-green-100 text-green-800" };
    if (score >= 60) return { variant: "secondary", text: "Good", className: "bg-yellow-100 text-yellow-800" };
    return { variant: "destructive", text: "Poor", className: "bg-red-100 text-red-800" };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Shield className="h-12 w-12 text-slate-700 mr-3" />
            <h1 className="text-4xl font-bold text-slate-800">SSL Security Checker</h1>
          </div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Analyze website security, verify SSL certificates, and check HTTPS implementation in real-time
          </p>
        </div>

        {/* URL Input Section */}
        <Card className="max-w-2xl mx-auto mb-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="h-5 w-5 mr-2 text-slate-700" />
              Enter Website URL
            </CardTitle>
            <CardDescription>
              Enter any website URL to analyze its security configuration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Input
                type="url"
                placeholder="example.com or https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 text-lg py-6"
                onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
              />
              <Button 
                onClick={handleCheck} 
                disabled={isChecking}
                className="px-8 py-6 bg-slate-800 hover:bg-slate-700 transition-all duration-200"
              >
                {isChecking ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Checking...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Shield className="h-4 w-4 mr-2" />
                    Analyze
                  </div>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        {result && (
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Security Overview */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    {result.isHttps ? (
                      <ShieldCheck className="h-6 w-6 mr-2 text-green-600" />
                    ) : (
                      <ShieldAlert className="h-6 w-6 mr-2 text-red-600" />
                    )}
                    Security Overview for {formatUrl(url)}
                  </CardTitle>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${getScoreColor(getSecurityScore(result))}`}>
                      {getSecurityScore(result)}/100
                    </div>
                    <Badge className={getScoreBadge(getSecurityScore(result)).className}>
                      {getScoreBadge(getSecurityScore(result)).text}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Alert className={result.isHttps ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                    <div className="flex items-center">
                      {result.isHttps ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      <AlertDescription className="ml-2">
                        <strong>HTTPS:</strong> {result.isHttps ? "Enabled" : "Not Enabled"}
                      </AlertDescription>
                    </div>
                  </Alert>
                  
                  <Alert className={result.certificate.isValid ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                    <div className="flex items-center">
                      {result.certificate.isValid ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      <AlertDescription className="ml-2">
                        <strong>SSL Certificate:</strong> {result.certificate.isValid ? "Valid" : "Invalid"}
                      </AlertDescription>
                    </div>
                  </Alert>
                  
                  <Alert className={result.certificate.hasCorrectDomain ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                    <div className="flex items-center">
                      {result.certificate.hasCorrectDomain ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      <AlertDescription className="ml-2">
                        <strong>Domain Match:</strong> {result.certificate.hasCorrectDomain ? "Verified" : "Mismatch"}
                      </AlertDescription>
                    </div>
                  </Alert>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Information Tabs */}
            <Tabs defaultValue="certificate" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm">
                <TabsTrigger value="certificate" className="flex items-center">
                  <Lock className="h-4 w-4 mr-2" />
                  Certificate Details
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center">
                  <Shield className="h-4 w-4 mr-2" />
                  Security Headers
                </TabsTrigger>
                <TabsTrigger value="recommendations" className="flex items-center">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Recommendations
                </TabsTrigger>
              </TabsList>

              <TabsContent value="certificate" className="space-y-4">
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>SSL Certificate Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-2">Certificate Authority</h4>
                          <p className="text-slate-600">{result.certificate.issuer}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-2">Common Name</h4>
                          <p className="text-slate-600">{result.certificate.commonName}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-2">Algorithm</h4>
                          <p className="text-slate-600">{result.certificate.algorithm}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-2 flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            Valid From
                          </h4>
                          <p className="text-slate-600">{result.certificate.validFrom}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-2 flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            Valid Until
                          </h4>
                          <p className="text-slate-600">{result.certificate.validUntil}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-700 mb-2 flex items-center">
                            <Key className="h-4 w-4 mr-1" />
                            Key Size
                          </h4>
                          <p className="text-slate-600">{result.certificate.keySize} bits</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-4">
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Security Headers Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(result.securityHeaders).map(([header, enabled]) => (
                        <div key={header} className="flex items-center justify-between p-3 rounded-lg border bg-slate-50">
                          <div className="flex items-center">
                            {enabled ? (
                              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                            ) : (
                              <XCircle className="h-5 w-5 text-red-600 mr-3" />
                            )}
                            <div>
                              <h4 className="font-semibold text-slate-700 capitalize">
                                {header.replace(/([A-Z])/g, ' $1').trim()}
                              </h4>
                              <p className="text-sm text-slate-600">
                                {getHeaderDescription(header)}
                              </p>
                            </div>
                          </div>
                          <Badge variant={enabled ? "default" : "destructive"} className={enabled ? "bg-green-100 text-green-800" : ""}>
                            {enabled ? "Present" : "Missing"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="recommendations" className="space-y-4">
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Security Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {result.recommendations.map((rec, index) => (
                        <Alert key={index} className="border-yellow-200 bg-yellow-50">
                          <AlertTriangle className="h-4 w-4 text-yellow-600" />
                          <AlertDescription className="text-yellow-800">
                            <strong>{rec.title}:</strong> {rec.description}
                          </AlertDescription>
                        </Alert>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  );
};

const getHeaderDescription = (header) => {
  const descriptions = {
    hsts: "Forces HTTPS connections and prevents protocol downgrade attacks",
    xFrameOptions: "Prevents clickjacking attacks by controlling iframe embedding",
    contentSecurityPolicy: "Prevents XSS attacks by controlling resource loading",
    xContentTypeOptions: "Prevents MIME type sniffing attacks",
    referrerPolicy: "Controls referrer information sent with requests"
  };
  return descriptions[header] || "Security header configuration";
};

export default SecurityChecker;