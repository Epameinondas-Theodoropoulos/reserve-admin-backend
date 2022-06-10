class ServiceFault(Exception):
    def __init__(self, message, error_code=0):
        self.error_code = error_code
        Exception.__init__(self, message)
