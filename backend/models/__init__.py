from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    fullname = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    userid = db.Column(db.String(50), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
        
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
        
    def to_dict(self):
        return {
            'id': self.id,
            'fullname': self.fullname,
            'email': self.email,
            'userid': self.userid
        }

# Economic data models
class GDPData(db.Model):
    __tablename__ = 'gdp_data'
    
    id = db.Column(db.Integer, primary_key=True)
    year = db.Column(db.Integer, nullable=False)
    sector = db.Column(db.String(100), nullable=False)
    contribution = db.Column(db.Float, nullable=False)

class InflationData(db.Model):
    __tablename__ = 'inflation_data'
    
    id = db.Column(db.Integer, primary_key=True)
    year = db.Column(db.Integer, nullable=False)
    cpi_index = db.Column(db.Float, nullable=False)
    inflation_rate = db.Column(db.Float, nullable=False)

class StockMarketData(db.Model):
    __tablename__ = 'stock_market_data'
    
    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.Date, nullable=False)
    stock_name = db.Column(db.String(100), nullable=False)
    closing_price = db.Column(db.Float, nullable=False)
